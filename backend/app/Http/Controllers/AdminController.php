<?php

// namespace App\Http\Controllers;

// use App\Models\Admin;
// use App\Models\Therapist;
// use App\Models\Patient;
// use App\Models\Session;
// use Illuminate\Http\Request;
// use Illuminate\Http\JsonResponse;

// class AdminController extends Controller
// {
//     /**
//      * Get dashboard statistics
//      */
//     public function dashboard(): JsonResponse
//     {
//         $totalTherapists = Therapist::count();
//         $totalPatients = Patient::count();
//         $totalSessions = Session::count();
//         $recentPatients = Patient::orderBy('created_at', 'desc')->take(5)->get();

//         return response()->json([
//             'success' => true,
//             'data' => [
//                 'total_therapists' => $totalTherapists,
//                 'total_patients' => $totalPatients,
//                 'total_sessions' => $totalSessions,
//                 'recent_patients' => $recentPatients,
//             ],
//         ]);
//     }

//     /**
//      * Get all admins
//      */
//     public function index(): JsonResponse
//     {
//         $admins = Admin::all();

//         return response()->json([
//             'success' => true,
//             'data' => $admins,
//         ]);
//     }

//     /**
//      * Get single admin
//      */
//     public function show(int $id): JsonResponse
//     {
//         $admin = Admin::find($id);

//         if (!$admin) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Admin not found',
//             ], 404);
//         }

//         return response()->json([
//             'success' => true,
//             'data' => $admin,
//         ]);
//     }

//     /**
//      * Create new admin
//      */
//     public function store(Request $request): JsonResponse
//     {
//         $request->validate([
//             'name' => 'required|string|max:255',
//             'email' => 'required|email|unique:admin,email',
//             'password' => 'required|string|min:8',
//         ]);

//         $admin = Admin::create([
//             'name' => $request->name,
//             'email' => $request->email,
//             'password' => $request->password,
//             'created_at' => now(),
//         ]);

//         return response()->json([
//             'success' => true,
//             'message' => 'Admin created successfully',
//             'data' => $admin,
//         ], 201);
//     }

//     /**
//      * Update admin
//      */
//     public function update(Request $request, int $id): JsonResponse
//     {
//         $admin = Admin::find($id);

//         if (!$admin) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Admin not found',
//             ], 404);
//         }

//         $request->validate([
//             'name' => 'sometimes|string|max:255',
//             'email' => 'sometimes|email|unique:admin,email,' . $id,
//         ]);

//         $admin->update($request->only(['name', 'email']));
//         if ($request->has('password')) {
//             $admin->password = $request->password;
//             $admin->save();
//         }

//         return response()->json([
//             'success' => true,
//             'message' => 'Admin updated successfully',
//             'data' => $admin,
//         ]);
//     }

//     /**
//      * Delete admin
//      */
//     public function destroy(int $id): JsonResponse
//     {
//         $admin = Admin::find($id);

//         if (!$admin) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Admin not found',
//             ], 404);
//         }

//         $admin->delete();

//         return response()->json([
//             'success' => true,
//             'message' => 'Admin deleted successfully',
//         ]);
//     }
// }


namespace App\Http\Controllers;

use App\Models\Admin;
use App\Models\Therapist;
use App\Models\Patient;
use App\Models\Session;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function dashboard(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => [
                'total_therapists' => Therapist::count(),
                'total_patients' => Patient::count(),
                'total_sessions' => Session::count(),
                'recent_patients' => Patient::orderBy('created_at', 'desc')->take(5)->get(),
            ],
        ]);
    }

    public function index(): JsonResponse
    {
        return response()->json(['success' => true, 'data' => Admin::all()]);
    }

    public function show(int $id): JsonResponse
    {
        $admin = Admin::find($id);
        if (!$admin) {
            return response()->json(['success' => false, 'message' => 'Admin not found'], 404);
        }
        return response()->json(['success' => true, 'data' => $admin]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
        ]);

        DB::beginTransaction();
        try {
            $user = User::create([
                'username' => explode('@', $request->email)[0] . '_adm',
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => 'admin'
            ]);

            $admin = Admin::create([
                'user_id' => $user->id,
                'name' => $request->name,
                'email' => $request->email,
                'created_at' => now(),
            ]);

            DB::commit();
            return response()->json(['success' => true, 'message' => 'Admin created successfully', 'data' => $admin], 201);
        } catch (\Exception $e) {
            DB::rollback();
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $admin = Admin::find($id);
        if (!$admin) {
            return response()->json(['success' => false, 'message' => 'Admin not found'], 404);
        }

        DB::beginTransaction();
        try {
            $admin->update($request->only(['name', 'email']));
            
            if ($request->has('email')) {
                User::where('id', $admin->user_id)->update(['email' => $request->email]);
            }
            if ($request->has('password')) {
                User::where('id', $admin->user_id)->update(['password' => Hash::make($request->password)]);
            }

            DB::commit();
            return response()->json(['success' => true, 'message' => 'Admin updated successfully', 'data' => $admin]);
        } catch (\Exception $e) {
            DB::rollback();
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        $admin = Admin::find($id);
        if (!$admin) {
            return response()->json(['success' => false, 'message' => 'Admin not found'], 404);
        }

        DB::beginTransaction();
        try {
            User::where('id', $admin->user_id)->delete();
            $admin->delete();
            DB::commit();
            return response()->json(['success' => true, 'message' => 'Admin deleted successfully']);
        } catch (\Exception $e) {
            DB::rollback();
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }
}