<?php

// use Illuminate\Http\Request;
// use Illuminate\Support\Facades\Route;
// use App\Http\Controllers\AuthController;
// use App\Http\Controllers\AdminController;
// use App\Http\Controllers\TherapistController;
// use App\Http\Controllers\PatientController;
// use App\Http\Controllers\SessionController;
// use App\Http\Controllers\WellbeingController;

// /*
// |--------------------------------------------------------------------------
// | API Routes
// |--------------------------------------------------------------------------
// */

// // Health check
// Route::get('/health', function () {
//     return response()->json(['status' => 'ok', 'message' => 'MindCare API is running']);
// });

// // Authentication routes
// Route::post('/auth/login', [AuthController::class, 'login']);
// Route::post('/auth/change-password', [AuthController::class, 'changePassword']);

// // Admin routes
// Route::prefix('admins')->group(function () {
//     Route::get('/', [AdminController::class, 'index']);
//     Route::get('/dashboard', [AdminController::class, 'dashboard']);
//     Route::post('/', [AdminController::class, 'store']);
//     Route::get('/{id}', [AdminController::class, 'show']);
//     Route::put('/{id}', [AdminController::class, 'update']);
//     Route::delete('/{id}', [AdminController::class, 'destroy']);
// });

// // Therapist routes
// Route::prefix('therapists')->group(function () {
//     Route::get('/', [TherapistController::class, 'index']);
//     Route::post('/', [TherapistController::class, 'store']);
//     Route::get('/{id}', [TherapistController::class, 'show']);
//     Route::put('/{id}', [TherapistController::class, 'update']);
//     Route::delete('/{id}', [TherapistController::class, 'destroy']);
//     Route::get('/{id}/patients', [TherapistController::class, 'patients']);
//     Route::get('/{id}/sessions', [TherapistController::class, 'sessions']);
//     Route::get('/{id}/dashboard', [TherapistController::class, 'dashboard']);
// });

// // Patient routes
// Route::prefix('patients')->group(function () {
//     Route::get('/', [PatientController::class, 'index']);
//     Route::post('/', [PatientController::class, 'store']);
//     Route::get('/unassigned', [PatientController::class, 'unassigned']);
//     Route::get('/therapist/{therapistId}', [PatientController::class, 'byTherapist']);
//     Route::get('/{id}', [PatientController::class, 'show']);
//     Route::put('/{id}', [PatientController::class, 'update']);
//     Route::delete('/{id}', [PatientController::class, 'destroy']);
//     Route::post('/{id}/assign-therapist', [PatientController::class, 'assignTherapist']);
//     Route::get('/{id}/sessions', [PatientController::class, 'sessions']);
//     Route::get('/{id}/wellbeing', [PatientController::class, 'wellbeing']);
//     Route::get('/{id}/dashboard', [PatientController::class, 'dashboard']);
// });

// // Session routes
// Route::prefix('sessions')->group(function () {
//     Route::get('/', [SessionController::class, 'index']);
//     Route::post('/', [SessionController::class, 'store']);
//     Route::get('/stats', [SessionController::class, 'stats']);
//     Route::get('/{id}', [SessionController::class, 'show']);
//     Route::put('/{id}', [SessionController::class, 'update']);
//     Route::delete('/{id}', [SessionController::class, 'destroy']);
// });

// // Wellbeing routes
// Route::prefix('wellbeing')->group(function () {
//     Route::get('/', [WellbeingController::class, 'index']);
//     Route::post('/', [WellbeingController::class, 'store']);
//     Route::get('/patient/{patientId}/today', [WellbeingController::class, 'today']);
//     Route::get('/patient/{patientId}/stats', [WellbeingController::class, 'stats']);
//     Route::get('/{id}', [WellbeingController::class, 'show']);
//     Route::put('/{id}', [WellbeingController::class, 'update']);
//     Route::delete('/{id}', [WellbeingController::class, 'destroy']);
// });


use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\TherapistController;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\SessionController;
use App\Http\Controllers\WellbeingController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Health check
Route::get('/health', function () {
    return response()->json(['status' => 'ok', 'message' => 'MindCare API is running']);
});

// Authentication routes - Public
Route::post('/auth/login', [AuthController::class, 'login']);
Route::post('/auth/change-password', [AuthController::class, 'changePassword']);

// Protected routes (Ensure these are behind middleware if needed)
// Filhak bina middleware ke rakha hai jaisa aapka purana logic tha
Route::prefix('admins')->group(function () {
    Route::get('/', [AdminController::class, 'index']);
    Route::get('/dashboard', [AdminController::class, 'dashboard']);
    Route::post('/', [AdminController::class, 'store']);
    Route::get('/{id}', [AdminController::class, 'show']);
    Route::put('/{id}', [AdminController::class, 'update']);
    Route::delete('/{id}', [AdminController::class, 'destroy']);
});

Route::prefix('therapists')->group(function () {
    Route::get('/', [TherapistController::class, 'index']);
    Route::post('/', [TherapistController::class, 'store']);
    Route::get('/{id}', [TherapistController::class, 'show']);
    Route::put('/{id}', [TherapistController::class, 'update']);
    Route::delete('/{id}', [TherapistController::class, 'destroy']);
    Route::get('/{id}/patients', [TherapistController::class, 'patients']);
    Route::get('/{id}/sessions', [TherapistController::class, 'sessions']);
    Route::get('/{id}/dashboard', [TherapistController::class, 'dashboard']);
});

Route::prefix('patients')->group(function () {
    Route::get('/', [PatientController::class, 'index']);
    Route::post('/', [PatientController::class, 'store']);
    Route::get('/unassigned', [PatientController::class, 'unassigned']);
    Route::get('/therapist/{therapistId}', [PatientController::class, 'byTherapist']);
    Route::get('/{id}', [PatientController::class, 'show']);
    Route::put('/{id}', [PatientController::class, 'update']);
    Route::delete('/{id}', [PatientController::class, 'destroy']);
    Route::post('/{id}/assign-therapist', [PatientController::class, 'assignTherapist']);
    Route::get('/{id}/sessions', [PatientController::class, 'sessions']);
    Route::get('/{id}/wellbeing', [PatientController::class, 'wellbeing']);
    Route::get('/{id}/dashboard', [PatientController::class, 'dashboard']);
});

Route::prefix('sessions')->group(function () {
    Route::get('/', [SessionController::class, 'index']);
    Route::post('/', [SessionController::class, 'store']);
    Route::get('/stats', [SessionController::class, 'stats']);
    Route::get('/{id}', [SessionController::class, 'show']);
    Route::put('/{id}', [SessionController::class, 'update']);
    Route::delete('/{id}', [SessionController::class, 'destroy']);
});

Route::prefix('wellbeing')->group(function () {
    Route::get('/', [WellbeingController::class, 'index']);
    Route::post('/', [WellbeingController::class, 'store']);
    Route::get('/patient/{patientId}/today', [WellbeingController::class, 'today']);
    Route::get('/patient/{patientId}/stats', [WellbeingController::class, 'stats']);
    Route::get('/{id}', [WellbeingController::class, 'show']);
    Route::put('/{id}', [WellbeingController::class, 'update']);
    Route::delete('/{id}', [WellbeingController::class, 'destroy']);
});