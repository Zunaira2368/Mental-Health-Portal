<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DailyWellbeing extends Model
{
    use HasFactory;

    protected $table = 'daily_wellbeing';

    public $timestamps = false;

    protected $fillable = [
        'patient_id',
        'mood_level',
        'stress_level',
        'notes',
        'recorded_date',
        'created_at',
    ];

    protected $casts = [
        'patient_id' => 'integer',
        'mood_level' => 'integer',
        'stress_level' => 'integer',
        'recorded_date' => 'date',
        'created_at' => 'datetime',
    ];

    public function patient()
    {
        return $this->belongsTo(Patient::class, 'patient_id');
    }
}
