<?php

// namespace App\Http\Controllers;

// use App\Models\Session;
// use App\Models\Patient;
// use App\Models\Therapist;
// use Illuminate\Http\Request;
// use Illuminate\Http\JsonResponse;

// class SessionController extends Controller
// {
//     /**
//      * Get all sessions
//      */
//     public function index(Request $request): JsonResponse
//     {
//         $query = Session::with(['patient', 'therapist']);

//         if ($request->has('patient_id')) {
//             $query->where('patient_id', $request->patient_id);
//         }

//         if ($request->has('therapist_id')) {
//             $query->where('therapist_id', $request->therapist_id);
//         }

//         if ($request->has('from') && $request->has('to')) {
//             $query->whereBetween('session_date', [$request->from, $request->to]);
//         }

//         $sessions = $query->orderBy('session_date', 'desc')->get();

//         return response()->json([
//             'success' => true,
//             'data' => $sessions,
//         ]);
//     }

//     /**
//      * Get single session
//      */
//     public function show(int $id): JsonResponse
//     {
//         $session = Session::with(['patient', 'therapist'])->find($id);

//         if (!$session) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Session not found',
//             ], 404);
//         }

//         return response()->json([
//             'success' => true,
//             'data' => $session,
//         ]);
//     }

//     /**
//      * Create new session
//      */
//     public function store(Request $request): JsonResponse
//     {
//         $request->validate([
//             'patient_id' => 'required|integer|exists:patient,id',
//             'therapist_id' => 'required|integer|exists:therapist,id',
//             'rating' => 'nullable|integer|min:1|max:10',
//             'notes' => 'nullable|string',
//             'session_date' => 'nullable|date',
//         ]);

//         $session = Session::create([
//             'patient_id' => $request->patient_id,
//             'therapist_id' => $request->therapist_id,
//             'rating' => $request->rating,
//             'notes' => $request->notes,
//             'session_date' => $request->session_date ?? now(),
//             'created_at' => now(),
//         ]);

//         $session->load(['patient', 'therapist']);

//         return response()->json([
//             'success' => true,
//             'message' => 'Session created successfully',
//             'data' => $session,
//         ], 201);
//     }

//     /**
//      * Update session
//      */
//     public function update(Request $request, int $id): JsonResponse
//     {
//         $session = Session::find($id);

//         if (!$session) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Session not found',
//             ], 404);
//         }

//         $request->validate([
//             'rating' => 'sometimes|nullable|integer|min:1|max:10',
//             'notes' => 'sometimes|nullable|string',
//             'session_date' => 'sometimes|nullable|date',
//         ]);

//         $session->update($request->only(['rating', 'notes', 'session_date']));
//         $session->load(['patient', 'therapist']);

//         return response()->json([
//             'success' => true,
//             'message' => 'Session updated successfully',
//             'data' => $session,
//         ]);
//     }

//     /**
//      * Delete session
//      */
//     public function destroy(int $id): JsonResponse
//     {
//         $session = Session::find($id);

//         if (!$session) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Session not found',
//             ], 404);
//         }

//         $session->delete();

//         return response()->json([
//             'success' => true,
//             'message' => 'Session deleted successfully',
//         ]);
//     }

//     /**
//      * Get session statistics
//      */
//     public function stats(): JsonResponse
//     {
//         $totalSessions = Session::count();
//         $avgRating = Session::avg('rating');
//         $sessionsThisMonth = Session::whereMonth('session_date', now()->month)
//             ->whereYear('session_date', now()->year)
//             ->count();

//         return response()->json([
//             'success' => true,
//             'data' => [
//                 'total_sessions' => $totalSessions,
//                 'average_rating' => round($avgRating, 1),
//                 'sessions_this_month' => $sessionsThisMonth,
//             ],
//         ]);
//     }
// }


namespace App\Http\Controllers;

use App\Models\Session;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class SessionController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        // If filtering by patient or therapist, join through appointments to map correctly
        if ($request->filled('patient_id') || $request->filled('therapist_id')) {
            $query = DB::table('sessions')
                ->join('appointments', 'sessions.appointment_id', '=', 'appointments.id')
                ->join('patient', 'appointments.patient_id', '=', 'patient.id')
                ->select('sessions.*', 'patient.id as patient_id', 'patient.name as patient_name');

            if ($request->filled('patient_id')) {
                $query->where('appointments.patient_id', $request->patient_id);
            }
            if ($request->filled('therapist_id')) {
                $query->where('appointments.therapist_id', $request->therapist_id);
            }
            if ($request->filled('from') && $request->filled('to')) {
                $query->whereBetween('sessions.session_date', [$request->from, $request->to]);
            }

            $data = $query->orderBy('sessions.session_date', 'desc')->get();
            return response()->json(['success' => true, 'data' => $data]);
        }

        // Fallback: return raw sessions table rows
        $query = Session::orderBy('session_date', 'desc');
        if ($request->filled('from') && $request->filled('to')) {
            $query->whereBetween('session_date', [$request->from, $request->to]);
        }

        return response()->json(['success' => true, 'data' => $query->get()]);
    }

    public function show(int $id): JsonResponse
    {
        $session = Session::with(['patient', 'therapist'])->find($id);
        if (!$session) {
            return response()->json(['success' => false, 'message' => 'Session not found'], 404);
        }
        return response()->json(['success' => true, 'data' => $session]);
    }

    public function store(Request $request): JsonResponse
    {
        // TEMP LOG: capture incoming payload for debugging (write directly to file because logger may be misconfigured)
        try {
            $dumpPath = storage_path('logs/session_payload.log');
            $entry = '[' . date('Y-m-d H:i:s') . '] ' . json_encode($request->all(), JSON_UNESCAPED_SLASHES) . PHP_EOL;
            file_put_contents($dumpPath, $entry, FILE_APPEND | LOCK_EX);
        } catch (\Exception $e) {
            // ignore
        }
        // Create session linked to an appointment. Accept either `appointment_id` OR `patient_id`+`therapist_id`.
        $request->validate([
            'appointment_id' => 'nullable|integer|exists:appointments,id',
            'patient_id' => 'nullable|integer',
            'therapist_id' => 'nullable|integer',
            'rating' => 'nullable|integer|min:1|max:10',
            'notes' => 'nullable|string',
            'session_date' => 'nullable|date',
        ]);

        $appointmentId = $request->appointment_id;

        if (!$appointmentId) {
            // require patient+therapist if appointment not provided
            if (!$request->patient_id || !$request->therapist_id) {
                return response()->json(['success' => false, 'message' => 'Either appointment_id or patient_id and therapist_id are required'], 422);
            }

            $patientId = $request->patient_id;
            $therapistId = $request->therapist_id;

            // try to find an existing appointment between them
            $appt = DB::table('appointments')
                ->where('patient_id', $patientId)
                ->where('therapist_id', $therapistId)
                ->orderBy('id', 'desc')
                ->first();

            if ($appt) {
                $appointmentId = $appt->id;
            } else {
                // create a lightweight appointment record with fields present in the MySQL schema
                $appointmentId = DB::table('appointments')->insertGetId([
                    'patient_id' => $patientId,
                    'therapist_id' => $therapistId,
                    'appointment_date' => $request->session_date ? date('Y-m-d', strtotime($request->session_date)) : date('Y-m-d'),
                    'status' => 'completed',
                    'created_at' => now(),
                ]);
            }
        }

        $session = Session::create([
            'appointment_id' => $appointmentId,
            'rating' => $request->rating,
            'notes' => $request->notes,
            'session_date' => $request->session_date ?? now(),
            'created_at' => now(),
            'payload' => '',
            'last_activity' => time(),
        ]);

        // Load patient and therapist info via appointments
        $row = DB::table('sessions')
            ->join('appointments', 'sessions.appointment_id', '=', 'appointments.id')
            ->join('patient', 'appointments.patient_id', '=', 'patient.id')
            ->leftJoin('therapist', 'appointments.therapist_id', '=', 'therapist.id')
            ->where('sessions.id', $session->id)
            ->select('sessions.*', 'patient.id as patient_id', 'patient.name as patient_name', 'therapist.id as therapist_id', 'therapist.name as therapist_name')
            ->first();

        return response()->json(['success' => true, 'message' => 'Session created successfully', 'data' => $row], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $session = Session::find($id);
        if (!$session) {
            return response()->json(['success' => false, 'message' => 'Session not found'], 404);
        }

        $session->update($request->only(['rating', 'notes', 'session_date']));
        return response()->json(['success' => true, 'message' => 'Session updated successfully', 'data' => $session->load(['patient', 'therapist'])]);
    }

    public function destroy(int $id): JsonResponse
    {
        $session = Session::find($id);
        if (!$session) {
            return response()->json(['success' => false, 'message' => 'Session not found'], 404);
        }
        $session->delete();
        return response()->json(['success' => true, 'message' => 'Session deleted successfully']);
    }

    public function stats(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => [
                'total_sessions' => Session::count(),
                'average_rating' => round(Session::avg('rating'), 1),
                'sessions_this_month' => Session::whereMonth('session_date', now()->month)->whereYear('session_date', now()->year)->count(),
            ],
        ]);
    }
}