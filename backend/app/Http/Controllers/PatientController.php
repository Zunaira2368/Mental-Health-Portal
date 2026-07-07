<?php

// namespace App\Http\Controllers;

// use App\Models\Patient;
// use App\Models\Therapist;
// use App\Models\Session;
// use App\Models\DailyWellbeing;
// use Illuminate\Http\Request;
// use Illuminate\Http\JsonResponse;

// class PatientController extends Controller
// {
//     /**
//      * Get all patients
//      */
//     public function index(): JsonResponse
//     {
//         $patients = Patient::with('therapist')->get();

//         return response()->json([
//             'success' => true,
//             'data' => $patients,
//         ]);
//     }

//     /**
//      * Get single patient
//      */
//     public function show(int $id): JsonResponse
//     {
//         $patient = Patient::with('therapist')->find($id);

//         if (!$patient) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Patient not found',
//             ], 404);
//         }

//         return response()->json([
//             'success' => true,
//             'data' => $patient,
//         ]);
//     }

//     /**
//      * Create new patient
//      */
//     public function store(Request $request): JsonResponse
//     {
//         $request->validate([
//             'name' => 'required|string|max:255',
//             'email' => 'required|email|unique:patient,email',
//             'password' => 'required|string|min:8',
//             'age' => 'nullable|integer|min:1|max:120',
//             'contact_number' => 'nullable|string|max:20',
//             'gender' => 'nullable|in:Male,Female,Other',
//             'therapist_id' => 'nullable|integer|exists:therapist,id',
//             'appointment_time' => 'nullable|date',
//             'profile_image' => 'nullable|string',
//         ]);

//         $patient = Patient::create([
//             'name' => $request->name,
//             'email' => $request->email,
//             'password' => $request->password,
//             'age' => $request->age,
//             'contact_number' => $request->contact_number,
//             'gender' => $request->gender,
//             'therapist_id' => $request->therapist_id,
//             'appointment_time' => $request->appointment_time,
//             'profile_image' => $request->profile_image,
//             'must_change_password' => true,
//             'created_at' => now(),
//         ]);

//         $patient->load('therapist');

//         return response()->json([
//             'success' => true,
//             'message' => 'Patient created successfully',
//             'data' => $patient,
//         ], 201);
//     }

//     /**
//      * Update patient
//      */
//     public function update(Request $request, int $id): JsonResponse
//     {
//         $patient = Patient::find($id);

//         if (!$patient) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Patient not found',
//             ], 404);
//         }

//         $request->validate([
//             'name' => 'sometimes|string|max:255',
//             'email' => 'sometimes|email|unique:patient,email,' . $id,
//             'age' => 'sometimes|nullable|integer|min:1|max:120',
//             'contact_number' => 'sometimes|nullable|string|max:20',
//             'gender' => 'sometimes|nullable|in:Male,Female,Other',
//             'therapist_id' => 'sometimes|nullable|integer|exists:therapist,id',
//             'appointment_time' => 'sometimes|nullable|date',
//             'profile_image' => 'sometimes|nullable|string',
//         ]);

//         $patient->update($request->only([
//             'name', 'email', 'age', 'contact_number', 'gender',
//             'therapist_id', 'appointment_time', 'profile_image'
//         ]));

//         $patient->load('therapist');

//         return response()->json([
//             'success' => true,
//             'message' => 'Patient updated successfully',
//             'data' => $patient,
//         ]);
//     }

//     /**
//      * Delete patient
//      */
//     public function destroy(int $id): JsonResponse
//     {
//         $patient = Patient::find($id);

//         if (!$patient) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Patient not found',
//             ], 404);
//         }

//         $patient->delete();

//         return response()->json([
//             'success' => true,
//             'message' => 'Patient deleted successfully',
//         ]);
//     }

//     /**
//      * Assign therapist to patient
//      */
//     public function assignTherapist(int $id, Request $request): JsonResponse
//     {
//         $request->validate([
//             'therapist_id' => 'required|integer|exists:therapist,id',
//         ]);

//         $patient = Patient::find($id);

//         if (!$patient) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Patient not found',
//             ], 404);
//         }

//         $patient->therapist_id = $request->therapist_id;
//         $patient->save();
//         $patient->load('therapist');

//         return response()->json([
//             'success' => true,
//             'message' => 'Therapist assigned successfully',
//             'data' => $patient,
//         ]);
//     }

//     /**
//      * Get patient's sessions
//      */
//     public function sessions(int $id): JsonResponse
//     {
//         $patient = Patient::find($id);

//         if (!$patient) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Patient not found',
//             ], 404);
//         }

//         $sessions = Session::where('patient_id', $id)
//             ->orderBy('session_date', 'desc')
//             ->get();

//         return response()->json([
//             'success' => true,
//             'data' => $sessions,
//         ]);
//     }

//     /**
//      * Get patient's wellbeing records
//      */
//     public function wellbeing(int $id): JsonResponse
//     {
//         $patient = Patient::find($id);

//         if (!$patient) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Patient not found',
//             ], 404);
//         }

//         $wellbeing = DailyWellbeing::where('patient_id', $id)
//             ->orderBy('recorded_date', 'desc')
//             ->get();

//         return response()->json([
//             'success' => true,
//             'data' => $wellbeing,
//         ]);
//     }

//     /**
//      * Get patient dashboard stats
//      */
//     public function dashboard(int $id): JsonResponse
//     {
//         $patient = Patient::find($id);

//         if (!$patient) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Patient not found',
//             ], 404);
//         }

//         $totalSessions = Session::where('patient_id', $id)->count();
//         $avgRating = Session::where('patient_id', $id)->avg('rating');
//         $wellbeingTrend = DailyWellbeing::where('patient_id', $id)
//             ->orderBy('recorded_date', 'desc')
//             ->take(7)
//             ->get();
//         $recentSessions = Session::where('patient_id', $id)
//             ->orderBy('session_date', 'desc')
//             ->take(5)
//             ->get();

//         return response()->json([
//             'success' => true,
//             'data' => [
//                 'total_sessions' => $totalSessions,
//                 'average_rating' => round($avgRating, 1),
//                 'wellbeing_trend' => $wellbeingTrend,
//                 'recent_sessions' => $recentSessions,
//                 'therapist' => $patient->therapist,
//             ],
//         ]);
//     }

//     /**
//      * Get patients without therapist
//      */
//     public function unassigned(): JsonResponse
//     {
//         $patients = Patient::whereNull('therapist_id')->get();

//         return response()->json([
//             'success' => true,
//             'data' => $patients,
//         ]);
//     }

//     /**
//      * Get patients by therapist
//      */
//     public function byTherapist(int $therapistId): JsonResponse
//     {
//         $patients = Patient::where('therapist_id', $therapistId)
//             ->with('therapist')
//             ->get();

//         return response()->json([
//             'success' => true,
//             'data' => $patients,
//         ]);
//     }
// }


namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\Therapist;
use App\Models\Session;
use App\Models\DailyWellbeing;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class PatientController extends Controller
{
    public function index(): JsonResponse
    {
        $patients = Patient::with('therapist')->get();
        return response()->json([
            'success' => true,
            'data' => $patients,
        ]);
    }

    public function show(int $id): JsonResponse
    {
        $patient = Patient::with('therapist')->find($id);

        if (!$patient) {
            return response()->json(['success' => false, 'message' => 'Patient not found'], 404);
        }

        return response()->json(['success' => true, 'data' => $patient]);
    }

    /**
     * Create new patient (Handled by Admin Form layout)
     */
    // public function store(Request $request): JsonResponse
    // {
    //     $request->validate([
    //         'name' => 'required|string|max:255',
    //         'email' => 'required|email|unique:users,email', // Email duplication handling on central map
    //         'age' => 'nullable|integer|min:1|max:120',
    //         'contact_number' => 'nullable|string|max:20',
    //         'gender' => 'required|string',
    //         'therapist_id' => 'nullable|integer',
    //         'appointment_time' => 'nullable|date',
    //         'profile_image' => 'nullable|string',
    //     ]);

    //     DB::beginTransaction();
    //     try {
    //         // Auto generate internal configurations
    //         $hiddenUsername = explode('@', $request->email)[0] . '_' . rand(100, 999);
    //         $tempPassword = 'Patient@' . rand(100, 999);

    //         // 1. Insert authentication profile
    //         $user = User::create([
    //             'username' => $hiddenUsername,
    //             'email' => $request->email,
    //             'password' => Hash::make($tempPassword),
    //             'role' => 'patient'
    //         ]);

    //         // 2. Insert clinical business tracking data
    //         $patient = Patient::create([
    //             'user_id' => $user->id,
    //             'name' => $request->name,
    //             'email' => $request->email,
    //             'age' => $request->age,
    //             'contact_number' => $request->contact_number,
    //             'gender' => $request->gender,
    //             'therapist_id' => $request->therapist_id,
    //             'appointment_time' => $request->appointment_time,
    //             'profile_image' => $request->profile_image,
    //             'must_change_password' => 1,
    //             'created_at' => now(),
    //         ]);

    //         // 3. Connect appointment map if active on screen dropdown
    //         if ($request->appointment_time && $request->therapist_id) {
    //             DB::table('appointments')->insert([
    //                 'patient_id' => $patient->id,
    //                 'therapist_id' => $request->therapist_id,
    //                 'appointment_date' => $request->appointment_time,
    //                 'status' => 'pending',
    //                 'created_at' => now(),
    //             ]);
    //         }

    //         DB::commit();
    //         $patient->load('therapist');

    //         return response()->json([
    //             'success' => true,
    //             'message' => 'Patient created successfully',
    //             'data' => [
    //                 'patient_profile' => $patient,
    //                 'email' => $user->email,
    //                 'temporary_password' => $tempPassword // Direct visual output for Admin
    //             ]
    //         ], 201);

    //     } catch (\Exception $e) {
    //         DB::rollback();
    //         return response()->json([
    //             'success' => false,
    //             'message' => 'Database operation error: ' . $e->getMessage()
    //         ], 500);
    //     }
    // }


    public function store(Request $request): JsonResponse
{
    $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|unique:users,email',
        'age' => 'nullable|integer|min:1|max:120',
        'contact_number' => 'nullable|string|max:20',
        'gender' => 'required|string',
        'therapist_id' => 'nullable|integer',
        'appointment_time' => 'nullable|date',
        'password' => 'nullable|string|min:8',
        'must_change_password' => 'nullable|boolean',
    ]);

    $therapistId = $request->filled('therapist_id') ? (int) $request->therapist_id : null;

    DB::beginTransaction();
    try {
        $hiddenUsername = explode('@', $request->email)[0] . '_' . rand(100, 999);
        $tempPassword = $request->password ?: 'Patient@' . rand(100, 999);

        // 1. Authentication User
        $user = User::create([
            'username' => $hiddenUsername,
            'email' => $request->email,
            'password' => Hash::make($tempPassword),
            'role' => 'patient'
        ]);

        // 2. Patient Profile (ONLY DB COLUMNS)
        $patient = Patient::create([
            'user_id' => $user->id,
            'name' => $request->name,
            'age' => $request->age,
            'contact_number' => $request->contact_number,
            'gender' => $request->gender,
            'therapist_id' => $therapistId,
            'appointment_time' => $request->appointment_time,
            'profile_image' => $request->profile_image,
            'must_change_password' => $request->filled('must_change_password') ? (bool) $request->must_change_password : 1,
            'created_at' => now(),
        ]);

        // 3. Appointment Mapping
        if ($request->appointment_time && $therapistId) {
            DB::table('appointments')->insert([
                'patient_id' => $patient->id,
                'therapist_id' => $therapistId,
                'appointment_date' => $request->appointment_time,
                'status' => 'pending',
                'created_at' => now(),
            ]);
        }

        DB::commit();
        $patient->load('therapist');

        return response()->json([
            'success' => true,
            'message' => 'Patient created successfully',
            'data' => [
                'id' => $patient->id,
                'patient_profile' => $patient,
                'email' => $user->email,
                'temporary_password' => $tempPassword
            ]
        ], 201);

    } catch (\Exception $e) {
        DB::rollback();
        return response()->json([
            'success' => false,
            'message' => 'Database operation error: ' . $e->getMessage()
        ], 500);
    }
}

    public function update(Request $request, int $id): JsonResponse
    {
        $patient = Patient::find($id);

        if (!$patient) {
            return response()->json(['success' => false, 'message' => 'Patient not found'], 404);
        }

        $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $patient->user_id,
            'password' => 'sometimes|string|min:8',
            'must_change_password' => 'sometimes|boolean',
        ]);

        DB::beginTransaction();
        try {
            $patient->update($request->only([
                'name', 'age', 'contact_number', 'gender',
                'therapist_id', 'appointment_time', 'profile_image'
            ]));

            if ($request->has('email')) {
                User::where('id', $patient->user_id)->update(['email' => $request->email]);
            }

            if ($request->has('password')) {
                User::where('id', $patient->user_id)->update(['password' => Hash::make($request->password)]);
            }

            if ($request->has('must_change_password')) {
                $patient->update(['must_change_password' => (bool) $request->must_change_password]);
            }

            DB::commit();
            $patient->load('therapist');

            return response()->json(['success' => true, 'message' => 'Patient updated successfully', 'data' => $patient]);
        } catch (\Exception $e) {
            DB::rollback();
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        $patient = Patient::find($id);
        if (!$patient) {
            return response()->json(['success' => false, 'message' => 'Patient not found'], 404);
        }

        DB::beginTransaction();
        try {
            User::where('id', $patient->user_id)->delete();
            $patient->delete();
            DB::commit();
            return response()->json(['success' => true, 'message' => 'Patient deleted successfully']);
        } catch (\Exception $e) {
            DB::rollback();
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function assignTherapist(int $id, Request $request): JsonResponse
    {
        $request->validate(['therapist_id' => 'required|integer']);
        $patient = Patient::find($id);

        if (!$patient) {
            return response()->json(['success' => false, 'message' => 'Patient not found'], 404);
        }

        $patient->therapist_id = $request->therapist_id;
        $patient->save();
        return response()->json(['success' => true, 'data' => $patient->load('therapist')]);
    }

    public function sessions(int $id): JsonResponse
    {
        $sessions = Session::where('patient_id', $id)->orderBy('session_date', 'desc')->get();
        return response()->json(['success' => true, 'data' => $sessions]);
    }

    public function wellbeing(int $id): JsonResponse
    {
        $wellbeing = DailyWellbeing::where('patient_id', $id)->orderBy('recorded_date', 'desc')->get();
        return response()->json(['success' => true, 'data' => $wellbeing]);
    }

    public function dashboard(int $id): JsonResponse
    {
        $patient = Patient::find($id);
        if (!$patient) {
            return response()->json(['success' => false, 'message' => 'Patient not found'], 404);
        }

        $therapist = $patient->therapist()->with('user')->first();
        $therapistData = null;

        if ($therapist) {
            $therapistData = [
                'id' => $therapist->id,
                'name' => $therapist->name,
                'email' => $therapist->user?->email ?? null,
                'qualification' => $therapist->specialization ?? null,
                'contact_number' => $therapist->contact_number,
                'gender' => $therapist->gender,
                'age' => $therapist->age,
                'profile_image' => $therapist->profile_image,
                'experience_years' => $therapist->experience_years,
            ];
        }

        // sessions are linked via appointments (sessions.appointment_id -> appointments.id)
        $totalSessions = DB::table('sessions')
            ->join('appointments', 'sessions.appointment_id', '=', 'appointments.id')
            ->where('appointments.patient_id', $id)
            ->count();

        $avgRating = DB::table('sessions')
            ->join('appointments', 'sessions.appointment_id', '=', 'appointments.id')
            ->where('appointments.patient_id', $id)
            ->avg('sessions.rating');

        $recentSessions = DB::table('sessions')
            ->join('appointments', 'sessions.appointment_id', '=', 'appointments.id')
            ->where('appointments.patient_id', $id)
            ->orderBy('sessions.session_date', 'desc')
            ->take(5)
            ->select('sessions.*')
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'total_sessions' => $totalSessions,
                'average_rating' => round($avgRating, 1),
                'wellbeing_trend' => DailyWellbeing::where('patient_id', $id)->orderBy('recorded_date', 'desc')->take(7)->get(),
                'recent_sessions' => $recentSessions,
                'therapist' => $therapistData,
            ],
        ]);
    }

    public function unassigned(): JsonResponse
    {
        return response()->json(['success' => true, 'data' => Patient::whereNull('therapist_id')->get()]);
    }

    public function byTherapist(int $therapistId): JsonResponse
    {
        return response()->json(['success' => true, 'data' => Patient::where('therapist_id', $therapistId)->get()]);
    }
}