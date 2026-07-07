<?php

// namespace App\Http\Controllers;

// use App\Models\Therapist;
// use App\Models\Patient;
// use App\Models\Session;
// use Illuminate\Http\Request;
// use Illuminate\Http\JsonResponse;

// class TherapistController extends Controller
// {
//     /**
//      * Get all therapists
//      */
//     public function index(): JsonResponse
//     {
//         $therapists = Therapist::withCount('patients')->get();

//         return response()->json([
//             'success' => true,
//             'data' => $therapists,
//         ]);
//     }

//     /**
//      * Get single therapist
//      */
//     public function show(int $id): JsonResponse
//     {
//         $therapist = Therapist::with('patients')->find($id);

//         if (!$therapist) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Therapist not found',
//             ], 404);
//         }

//         return response()->json([
//             'success' => true,
//             'data' => $therapist,
//         ]);
//     }

//     /**
//      * Create new therapist
//      */
//     public function store(Request $request): JsonResponse
//     {
//         $request->validate([
//             'name' => 'required|string|max:255',
//             'email' => 'required|email|unique:therapist,email',
//             'password' => 'required|string|min:8',
//             'age' => 'nullable|integer|min:18|max:120',
//             'contact_number' => 'nullable|string|max:20',
//             'gender' => 'nullable|in:Male,Female,Other',
//             'qualification' => 'nullable|string|max:255',
//             'profile_image' => 'nullable|string',
//         ]);

//         $therapist = Therapist::create([
//             'name' => $request->name,
//             'email' => $request->email,
//             'password' => $request->password,
//             'age' => $request->age,
//             'contact_number' => $request->contact_number,
//             'gender' => $request->gender,
//             'qualification' => $request->qualification,
//             'profile_image' => $request->profile_image,
//             'must_change_password' => true,
//             'created_at' => now(),
//         ]);

//         return response()->json([
//             'success' => true,
//             'message' => 'Therapist created successfully',
//             'data' => $therapist,
//         ], 201);
//     }

//     /**
//      * Update therapist
//      */
//     public function update(Request $request, int $id): JsonResponse
//     {
//         $therapist = Therapist::find($id);

//         if (!$therapist) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Therapist not found',
//             ], 404);
//         }

//         $request->validate([
//             'name' => 'sometimes|string|max:255',
//             'email' => 'sometimes|email|unique:therapist,email,' . $id,
//             'age' => 'sometimes|nullable|integer|min:18|max:120',
//             'contact_number' => 'sometimes|nullable|string|max:20',
//             'gender' => 'sometimes|nullable|in:Male,Female,Other',
//             'qualification' => 'sometimes|nullable|string|max:255',
//             'profile_image' => 'sometimes|nullable|string',
//         ]);

//         $therapist->update($request->only([
//             'name', 'email', 'age', 'contact_number', 'gender', 'qualification', 'profile_image'
//         ]));

//         return response()->json([
//             'success' => true,
//             'message' => 'Therapist updated successfully',
//             'data' => $therapist,
//         ]);
//     }

//     /**
//      * Delete therapist
//      */
//     public function destroy(int $id): JsonResponse
//     {
//         $therapist = Therapist::find($id);

//         if (!$therapist) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Therapist not found',
//             ], 404);
//         }

//         // Unassign patients
//         Patient::where('therapist_id', $id)->update(['therapist_id' => null]);

//         $therapist->delete();

//         return response()->json([
//             'success' => true,
//             'message' => 'Therapist deleted successfully',
//         ]);
//     }

//     /**
//      * Get therapist's patients
//      */
//     public function patients(int $id): JsonResponse
//     {
//         $therapist = Therapist::find($id);

//         if (!$therapist) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Therapist not found',
//             ], 404);
//         }

//         $patients = Patient::where('therapist_id', $id)
//             ->orderBy('created_at', 'desc')
//             ->get();

//         return response()->json([
//             'success' => true,
//             'data' => $patients,
//         ]);
//     }

//     /**
//      * Get therapist's sessions
//      */
//     public function sessions(int $id, Request $request): JsonResponse
//     {
//         $therapist = Therapist::find($id);

//         if (!$therapist) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Therapist not found',
//             ], 404);
//         }

//         $query = Session::where('therapist_id', $id)
//             ->with('patient');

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
//      * Get therapist dashboard stats
//      */
//     public function dashboard(int $id): JsonResponse
//     {
//         $therapist = Therapist::find($id);

//         if (!$therapist) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Therapist not found',
//             ], 404);
//         }

//         $totalPatients = Patient::where('therapist_id', $id)->count();
//         $totalSessions = Session::where('therapist_id', $id)->count();
//         $avgRating = Session::where('therapist_id', $id)->avg('rating');
//         $recentSessions = Session::where('therapist_id', $id)
//             ->with('patient')
//             ->orderBy('session_date', 'desc')
//             ->take(5)
//             ->get();

//         return response()->json([
//             'success' => true,
//             'data' => [
//                 'total_patients' => $totalPatients,
//                 'total_sessions' => $totalSessions,
//                 'average_rating' => round($avgRating, 1),
//                 'recent_sessions' => $recentSessions,
//             ],
//         ]);
//     }
// }




namespace App\Http\Controllers;

use App\Models\Therapist;
use App\Models\Patient;
use App\Models\Session;
use App\Models\User; 
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash; 
use Illuminate\Support\Facades\DB;   

class TherapistController extends Controller
{
    public function index(): JsonResponse
    {
        $therapists = Therapist::withCount('patients')->get();
        return response()->json([
            'success' => true,
            'data' => $therapists,
        ]);
    }


public function store(Request $request): JsonResponse
{
    $request->validate([
        'name' => 'required|string|max:150',
        'email' => 'required|email|unique:users,email', 
        'gender' => 'required|string',
        'qualification' => 'nullable|string|max:255',
        'profile_image' => 'nullable|string',
        'age' => 'nullable|integer',
        'experience' => 'nullable|integer',
        'contact_number' => 'nullable|string|max:20',
        'therapist_id' => 'nullable',
        'password' => 'nullable|string|min:8',
        'must_change_password' => 'nullable|boolean',
    ]);

    DB::beginTransaction();
    try {
        $hiddenUsername = explode('@', $request->email)[0] . '_' . rand(100, 999);
        $tempPassword = $request->password ?: 'MindCare@' . rand(100, 999);

        // STEP 1: User Create
        $user = User::create([
            'username' => $hiddenUsername,
            'email' => $request->email,
            'password' => Hash::make($tempPassword), 
            'role' => 'therapist',
        ]);

        // STEP 2: Therapist Profile Create
        $therapist = Therapist::create([
            'user_id' => $user->id, 
            'name' => $request->name,
            'gender' => $request->gender,
            'specialization' => $request->qualification, // Frontend 'qualification' -> DB 'specialization'
            'experience_years' => $request->experience ?? 0,
            'age' => $request->age ?? 0,
            'contact_number' => $request->contact_number,
            'must_change_password' => $request->filled('must_change_password') ? (bool) $request->must_change_password : 1, 
            'profile_image' => $request->profile_image,
        ]);

        DB::commit();

        return response()->json([
            'success' => true,
            'message' => 'Therapist created successfully',
            'data' => [ 
                'id' => $therapist->id,
                'name' => $therapist->name, 
                'email' => $user->email,
                'temporary_password' => $tempPassword
            ]
        ], 201);

    } catch (\Exception $e) {
        DB::rollback();
        return response()->json([
            'success' => false, 
            'message' => 'Failed to create therapist record.',
            'error' => $e->getMessage()
        ], 500);
    }
}


    // public function store(Request $request): JsonResponse
    // {
    //     $request->validate([
    //         'name' => 'required|string|max:150',
    //         'email' => 'required|email|unique:users,email', 
    //         'gender' => 'required|string',
    //         'qualification' => 'nullable|string|max:255',
    //         'profile_image' => 'nullable|string',
    //     ]);

    //     DB::beginTransaction();
    //     try {
    //         // Database ki primary key validation bachanay ke liye auto-username background me banega
    //         $hiddenUsername = explode('@', $request->email)[0] . '_' . rand(100, 999);
            
    //         // Auto-generate Temporary Password
    //         $tempPassword = 'MindCare@' . rand(100, 999);

    //         // STEP 1: Main Users Table Entry
    //         $user = User::create([
    //             'username' => $hiddenUsername,
    //             'email' => $request->email,
    //             'password' => Hash::make($tempPassword), 
    //             'role' => 'therapist',
    //         ]);

    //         // STEP 2: Profile Table Entry
    //         $therapist = Therapist::create([
    //             'user_id' => $user->id, 
    //             'name' => $request->name,
    //             'specialization' => $request->qualification,
    //             'experience_years' => $request->experience ?? null,
    //             'must_change_password' => 1, 
    //             'profile_image' => $request->profile_image,
    //             'created_at' => now(),
    //         ]);

    //         DB::commit();

    //         return response()->json([
    //             'success' => true,
    //             'message' => 'Therapist created successfully',
    //             'data' => [
    //                 'therapist_id' => $therapist->id,
    //                 'name' => $therapist->name,
    //                 'email' => $user->email,
    //                 'temporary_password' => $tempPassword, 
    //             ]
    //         ], 201);

    //     } catch (\Exception $e) {
    //         DB::rollback();
    //         return response()->json([
    //             'success' => false,
    //             'message' => 'Failed to create therapist record.',
    //             'error' => $e->getMessage()
    //         ], 500);
    //     }
    // }

    public function show(int $id): JsonResponse
    {
        $therapist = Therapist::with('patients')->find($id);
        if (!$therapist) {
            return response()->json(['success' => false, 'message' => 'Therapist not found'], 404);
        }
        return response()->json(['success' => true, 'data' => $therapist]);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $therapist = Therapist::find($id);
        if (!$therapist) {
            return response()->json(['success' => false, 'message' => 'Therapist not found'], 404);
        }
        $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $therapist->user_id,
            'password' => 'sometimes|string|min:8',
            'must_change_password' => 'sometimes|boolean',
        ]);

        DB::beginTransaction();
        try {
            $therapist->update($request->only(['name', 'age', 'contact_number', 'gender', 'profile_image']));

            if ($request->has('email')) {
                User::where('id', $therapist->user_id)->update(['email' => $request->email]);
            }

            if ($request->has('password')) {
                User::where('id', $therapist->user_id)->update(['password' => Hash::make($request->password)]);
            }

            if ($request->has('must_change_password')) {
                $therapist->update(['must_change_password' => (bool) $request->must_change_password]);
            }

            DB::commit();
            return response()->json(['success' => true, 'message' => 'Therapist updated successfully', 'data' => $therapist]);
        } catch (\Exception $e) {
            DB::rollback();
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        $therapist = Therapist::find($id);
        if (!$therapist) {
            return response()->json(['success' => false, 'message' => 'Therapist not found'], 404);
        }
        Patient::where('therapist_id', $id)->update(['therapist_id' => null]);
        $therapist->delete();
        return response()->json(['success' => true, 'message' => 'Therapist deleted successfully']);
    }

    public function patients(int $id): JsonResponse
    {
        $therapist = Therapist::find($id);

        if (!$therapist) {
            return response()->json(['success' => false, 'message' => 'Therapist not found'], 404);
        }

        $patients = Patient::where('therapist_id', $id)
            ->with(['therapist' => function ($query) {
                $query->with('user');
            }])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $patients,
        ]);
    }

    public function sessions(int $id, Request $request): JsonResponse
    {
        $therapist = Therapist::find($id);

        if (!$therapist) {
            return response()->json(['success' => false, 'message' => 'Therapist not found'], 404);
        }

        // sessions are linked to appointments which hold therapist/patient mapping
        $query = DB::table('sessions')
            ->join('appointments', 'sessions.appointment_id', '=', 'appointments.id')
            ->join('patient', 'appointments.patient_id', '=', 'patient.id')
            ->where('appointments.therapist_id', $id)
            ->select(
                'sessions.id', 'sessions.appointment_id', 'sessions.session_date', 'sessions.rating', 'sessions.notes', 'sessions.created_at',
                'patient.id as patient_id', 'patient.name as patient_name', 'patient.contact_number as patient_contact_number', 'patient.gender as patient_gender', 'patient.age as patient_age'
            );

        if ($request->filled('from')) {
            $query->whereDate('sessions.session_date', '>=', $request->from);
        }

        if ($request->filled('to')) {
            $query->whereDate('sessions.session_date', '<=', $request->to);
        }

        $sessions = $query->orderBy('sessions.session_date', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => $sessions,
        ]);
    }

    public function dashboard(int $id): JsonResponse
    {
        $therapist = Therapist::find($id);

        if (!$therapist) {
            return response()->json(['success' => false, 'message' => 'Therapist not found'], 404);
        }

        $totalPatients = Patient::where('therapist_id', $id)->count();
        $totalSessions = DB::table('sessions')
            ->join('appointments', 'sessions.appointment_id', '=', 'appointments.id')
            ->where('appointments.therapist_id', $id)
            ->count();

        $avgRating = DB::table('sessions')
            ->join('appointments', 'sessions.appointment_id', '=', 'appointments.id')
            ->where('appointments.therapist_id', $id)
            ->avg('sessions.rating');

        $recentSessions = DB::table('sessions')
            ->join('appointments', 'sessions.appointment_id', '=', 'appointments.id')
            ->join('patient', 'appointments.patient_id', '=', 'patient.id')
            ->where('appointments.therapist_id', $id)
            ->orderBy('sessions.session_date', 'desc')
            ->take(5)
            ->select('sessions.*', 'patient.id as patient_id', 'patient.name as patient_name')
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'total_patients' => $totalPatients,
                'total_sessions' => $totalSessions,
                'average_rating' => round($avgRating, 1),
                'recent_sessions' => $recentSessions,
            ],
        ]);
    }
}