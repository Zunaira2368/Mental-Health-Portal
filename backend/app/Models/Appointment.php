<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Appointment extends Model
{
    use HasFactory;

    protected $table = 'appointments';

    public $timestamps = false;

    protected $fillable = [
        'patient_id',
        'therapist_id',
        'appointment_date',
        'appointment_time',
        'status',
        'notes',
        'created_at',
    ];

    protected $casts = [
        'patient_id' => 'integer',
        'therapist_id' => 'integer',
        'appointment_date' => 'date',
        'appointment_time' => 'datetime',
        'created_at' => 'datetime',
    ];

    public function patient()
    {
        return $this->belongsTo(Patient::class, 'patient_id');
    }

    public function therapist()
    {
        return $this->belongsTo(Therapist::class, 'therapist_id');
    }

    public function details()
    {
        return $this->hasMany(AppointmentDetail::class, 'appointment_id');
    }
}
