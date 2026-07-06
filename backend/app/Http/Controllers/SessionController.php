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

class SessionController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Session::with(['patient', 'therapist']);

        if ($request->has('patient_id')) {
            $query->where('patient_id', $request->patient_id);
        }
        if ($request->has('therapist_id')) {
            $query->where('therapist_id', $request->therapist_id);
        }
        if ($request->has('from') && $request->has('to')) {
            $query->whereBetween('session_date', [$request->from, $request->to]);
        }

        return response()->json(['success' => true, 'data' => $query->orderBy('session_date', 'desc')->get()]);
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
        $request->validate([
            'patient_id' => 'required|integer',
            'therapist_id' => 'required|integer',
            'rating' => 'nullable|integer|min:1|max:10',
            'notes' => 'nullable|string',
            'session_date' => 'nullable|date',
        ]);

        $session = Session::create([
            'patient_id' => $request->patient_id,
            'therapist_id' => $request->therapist_id,
            'rating' => $request->rating,
            'notes' => $request->notes,
            'session_date' => $request->session_date ?? now(),
            'created_at' => now(),
        ]);

        return response()->json(['success' => true, 'message' => 'Session created successfully', 'data' => $session->load(['patient', 'therapist'])], 201);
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