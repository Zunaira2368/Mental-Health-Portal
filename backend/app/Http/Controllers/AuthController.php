<?php

// namespace App\Http\Controllers;

// use App\Models\Admin;
// use App\Models\Therapist;
// use App\Models\Patient;
// use Illuminate\Http\Request;
// use Illuminate\Http\JsonResponse;

// class AuthController extends Controller
// {
//     /**
//      * Login for all user types
//      */
//     public function login(Request $request): JsonResponse
//     {
//         $request->validate([
//             'email' => 'required|email',
//             'password' => 'required',
//             'role' => 'required|in:admin,therapist,patient',
//         ]);

//         $email = $request->email;
//         $password = $request->password;
//         $role = $request->role;

//         $user = null;

//         switch ($role) {
//             case 'admin':
//                 $user = Admin::where('email', $email)->where('password', $password)->first();
//                 break;
//             case 'therapist':
//                 $user = Therapist::where('email', $email)->where('password', $password)->first();
//                 break;
//             case 'patient':
//                 $user = Patient::where('email', $email)->where('password', $password)->first();
//                 break;
//         }

//         if (!$user) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Invalid credentials',
//             ], 401);
//         }

//         $userData = $user->toArray();
//         $userData['role'] = $role;

//         return response()->json([
//             'success' => true,
//             'message' => 'Login successful',
//             'user' => $userData,
//         ]);
//     }

//     /**
//      * Change password for therapist or patient
//      */
//     public function changePassword(Request $request): JsonResponse
//     {
//         $request->validate([
//             'user_id' => 'required|integer',
//             'role' => 'required|in:therapist,patient',
//             'current_password' => 'required',
//             'new_password' => 'required|min:8',
//         ]);

//         $model = $request->role === 'therapist' ? Therapist::class : Patient::class;
//         $user = $model::find($request->user_id);

//         if (!$user) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'User not found',
//             ], 404);
//         }

//         if ($user->password !== $request->current_password) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Current password is incorrect',
//             ], 400);
//         }

//         $user->password = $request->new_password;
//         $user->must_change_password = false;
//         $user->save();

//         return response()->json([
//             'success' => true,
//             'message' => 'Password changed successfully',
//             'user' => $user->toArray(),
//         ]);
//     }
// }



namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class AuthController extends Controller
{
    /**
     * Login for all user types via central users table
     */
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        // Find user by email in the core users table
        $user = User::where('email', $request->email)->first();

        // Check if user exists and password matches standard Laravel hash
        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid credentials',
            ], 401);
        }

        // Fetch related profile details dynamically from therapist, patient, or admin tables
        $profile = DB::table($user->role)->where('user_id', $user->id)->first();

        if (!$profile) {
            return response()->json([
                'success' => false,
                'message' => 'User profile records missing.',
            ], 404);
        }

        // Check first-time login restriction flag
        $mustChangePassword = isset($profile->must_change_password) ? (bool)$profile->must_change_password : false;

        $profileData = (array) $profile;
        $profileData['id'] = (int) $profile->id;
        $profileData['user_id'] = $user->id;
        $profileData['profile_id'] = (int) $profile->id;
        $profileData['name'] = $profile->name ?? $user->username;
        $profileData['email'] = $user->email;
        $profileData['role'] = $user->role;
        $profileData['must_change_password'] = $mustChangePassword;

        return response()->json([
            'success' => true,
            'message' => 'Login successful',
            'must_change_password' => $mustChangePassword,
            'user' => $profileData,
        ]);
    }

    /**
     * Set/Change password handling first-time login
     */
    public function changePassword(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email',
            'current_password' => 'required',
            'new_password' => 'required|string|min:8',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->current_password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Current password is incorrect or user not found.',
            ], 400);
        }

        DB::beginTransaction();
        try {
            // Update password inside central users authentication table
            $user->update([
                'password' => Hash::make($request->new_password)
            ]);

            // Turn off the restriction flag in the respective profile mapping table
            DB::table($user->role)->where('user_id', $user->id)->update([
                'must_change_password' => 0
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Password changed successfully',
            ]);
        } catch (\Exception $e) {
            DB::rollback();
            return response()->json([
                'success' => false,
                'message' => 'Failed to change password: ' . $e->getMessage()
            ], 500);
        }
    }
}