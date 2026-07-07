<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Session extends Model
{
    use HasFactory;

    protected $table = 'sessions';

    public $timestamps = false;

    protected $fillable = [
        'appointment_id',
        'patient_id',
        'therapist_id',
        'payload',
        'last_activity',
        'rating',
        'notes',
        'session_date',
        'created_at',
    ];

    protected $casts = [
        'appointment_id' => 'integer',
        'patient_id' => 'integer',
        'therapist_id' => 'integer',
        'payload' => 'string',
        'last_activity' => 'integer',
        'rating' => 'integer',
        'session_date' => 'datetime',
        'created_at' => 'datetime',
    ];

    // Note: sessions are linked to patients/therapists via the `appointments` table.
    // Keep a basic appointment relation if needed elsewhere.
    public function appointment()
    {
        return $this->belongsTo('App\\Models\\Appointment', 'appointment_id');
    }
}
