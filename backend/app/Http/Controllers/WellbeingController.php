<?php

// namespace App\Http\Controllers;

// use App\Models\DailyWellbeing;
// use App\Models\Patient;
// use Illuminate\Http\Request;
// use Illuminate\Http\JsonResponse;

// class WellbeingController extends Controller
// {
//     /**
//      * Get all wellbeing records
//      */
//     public function index(Request $request): JsonResponse
//     {
//         $query = DailyWellbeing::with('patient');

//         if ($request->has('patient_id')) {
//             $query->where('patient_id', $request->patient_id);
//         }

//         if ($request->has('from') && $request->has('to')) {
//             $query->whereBetween('recorded_date', [$request->from, $request->to]);
//         }

//         $records = $query->orderBy('recorded_date', 'desc')->get();

//         return response()->json([
//             'success' => true,
//             'data' => $records,
//         ]);
//     }

//     /**
//      * Get single wellbeing record
//      */
//     public function show(int $id): JsonResponse
//     {
//         $record = DailyWellbeing::with('patient')->find($id);

//         if (!$record) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Record not found',
//             ], 404);
//         }

//         return response()->json([
//             'success' => true,
//             'data' => $record,
//         ]);
//     }

//     /**
//      * Create new wellbeing record
//      */
//     public function store(Request $request): JsonResponse
//     {
//         $request->validate([
//             'patient_id' => 'required|integer|exists:patient,id',
//             'mood_level' => 'required|integer|min:1|max:10',
//             'stress_level' => 'required|integer|min:1|max:10',
//             'notes' => 'nullable|string',
//             'recorded_date' => 'nullable|date',
//         ]);

//         $date = $request->recorded_date ?? now()->toDateString();

//         // Check if record already exists for this date
//         $existing = DailyWellbeing::where('patient_id', $request->patient_id)
//             ->where('recorded_date', $date)
//             ->first();

//         if ($existing) {
//             // Update existing record
//             $existing->update([
//                 'mood_level' => $request->mood_level,
//                 'stress_level' => $request->stress_level,
//                 'notes' => $request->notes,
//             ]);

//             return response()->json([
//                 'success' => true,
//                 'message' => 'Wellbeing record updated',
//                 'data' => $existing,
//             ]);
//         }

//         $wellbeing = DailyWellbeing::create([
//             'patient_id' => $request->patient_id,
//             'mood_level' => $request->mood_level,
//             'stress_level' => $request->stress_level,
//             'notes' => $request->notes,
//             'recorded_date' => $date,
//             'created_at' => now(),
//         ]);

//         $wellbeing->load('patient');

//         return response()->json([
//             'success' => true,
//             'message' => 'Wellbeing record created',
//             'data' => $wellbeing,
//         ], 201);
//     }

//     /**
//      * Update wellbeing record
//      */
//     public function update(Request $request, int $id): JsonResponse
//     {
//         $wellbeing = DailyWellbeing::find($id);

//         if (!$wellbeing) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Record not found',
//             ], 404);
//         }

//         $request->validate([
//             'mood_level' => 'sometimes|integer|min:1|max:10',
//             'stress_level' => 'sometimes|integer|min:1|max:10',
//             'notes' => 'sometimes|nullable|string',
//         ]);

//         $wellbeing->update($request->only(['mood_level', 'stress_level', 'notes']));
//         $wellbeing->load('patient');

//         return response()->json([
//             'success' => true,
//             'message' => 'Wellbeing record updated',
//             'data' => $wellbeing,
//         ]);
//     }

//     /**
//      * Delete wellbeing record
//      */
//     public function destroy(int $id): JsonResponse
//     {
//         $wellbeing = DailyWellbeing::find($id);

//         if (!$wellbeing) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Record not found',
//             ], 404);
//         }

//         $wellbeing->delete();

//         return response()->json([
//             'success' => true,
//             'message' => 'Record deleted successfully',
//         ]);
//     }

//     /**
//      * Get today's record for patient
//      */
//     public function today(int $patientId): JsonResponse
//     {
//         $record = DailyWellbeing::where('patient_id', $patientId)
//             ->where('recorded_date', now()->toDateString())
//             ->first();

//         return response()->json([
//             'success' => true,
//             'data' => $record,
//         ]);
//     }

//     /**
//      * Get wellbeing statistics for patient
//      */
//     public function stats(int $patientId): JsonResponse
//     {
//         $patient = Patient::find($patientId);

//         if (!$patient) {
//             return response()->json([
//                 'success' => false,
//                 'message' => 'Patient not found',
//             ], 404);
//         }

//         $records = DailyWellbeing::where('patient_id', $patientId)
//             ->orderBy('recorded_date', 'desc')
//             ->take(30)
//             ->get();

//         $avgMood = $records->avg('mood_level');
//         $avgStress = $records->avg('stress_level');

//         return response()->json([
//             'success' => true,
//             'data' => [
//                 'average_mood' => round($avgMood, 1),
//                 'average_stress' => round($avgStress, 1),
//                 'total_records' => $records->count(),
//                 'records' => $records,
//             ],
//         ]);
//     }
// }


namespace App\Http\Controllers;

use App\Models\DailyWellbeing;
use App\Models\Patient;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class WellbeingController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = DailyWellbeing::with('patient');

        if ($request->has('patient_id')) {
            $query->where('patient_id', $request->patient_id);
        }
        if ($request->has('from') && $request->has('to')) {
            $query->whereBetween('recorded_date', [$request->from, $request->to]);
        }

        return response()->json(['success' => true, 'data' => $query->orderBy('recorded_date', 'desc')->get()]);
    }

    public function show(int $id): JsonResponse
    {
        $record = DailyWellbeing::with('patient')->find($id);
        if (!$record) {
            return response()->json(['success' => false, 'message' => 'Record not found'], 404);
        }
        return response()->json(['success' => true, 'data' => $record]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'patient_id' => 'required|integer',
            'mood_level' => 'required|integer|min:1|max:10',
            'stress_level' => 'required|integer|min:1|max:10',
            'notes' => 'nullable|string',
            'recorded_date' => 'nullable|date',
        ]);

        $date = $request->recorded_date ?? now()->toDateString();

        $existing = DailyWellbeing::where('patient_id', $request->patient_id)->where('recorded_date', $date)->first();

        if ($existing) {
            $existing->update($request->only(['mood_level', 'stress_level', 'notes']));
            return response()->json(['success' => true, 'message' => 'Wellbeing record updated', 'data' => $existing]);
        }

        $wellbeing = DailyWellbeing::create([
            'patient_id' => $request->patient_id,
            'mood_level' => $request->mood_level,
            'stress_level' => $request->stress_level,
            'notes' => $request->notes,
            'recorded_date' => $date,
            'created_at' => now(),
        ]);

        return response()->json(['success' => true, 'message' => 'Wellbeing record created', 'data' => $wellbeing->load('patient')], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $wellbeing = DailyWellbeing::find($id);
        if (!$wellbeing) {
            return response()->json(['success' => false, 'message' => 'Record not found'], 404);
        }

        $wellbeing->update($request->only(['mood_level', 'stress_level', 'notes']));
        return response()->json(['success' => true, 'message' => 'Wellbeing record updated', 'data' => $wellbeing->load('patient')]);
    }

    public function destroy(int $id): JsonResponse
    {
        $wellbeing = DailyWellbeing::find($id);
        if (!$wellbeing) {
            return response()->json(['success' => false, 'message' => 'Record not found'], 404);
        }
        $wellbeing->delete();
        return response()->json(['success' => true, 'message' => 'Record deleted successfully']);
    }

    public function today(int $patientId): JsonResponse
    {
        return response()->json(['success' => true, 'data' => DailyWellbeing::where('patient_id', $patientId)->where('recorded_date', now()->toDateString())->first()]);
    }

    public function stats(int $patientId): JsonResponse
    {
        $records = DailyWellbeing::where('patient_id', $patientId)->orderBy('recorded_date', 'desc')->take(30)->get();
        return response()->json([
            'success' => true,
            'data' => [
                'average_mood' => round($records->avg('mood_level'), 1),
                'average_stress' => round($records->avg('stress_level'), 1),
                'total_records' => $records->count(),
                'records' => $records,
            ],
        ]);
    }
}