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
        'patient_id',
        'therapist_id',
        'rating',
        'notes',
        'session_date',
        'created_at',
    ];

    protected $casts = [
        'patient_id' => 'integer',
        'therapist_id' => 'integer',
        'rating' => 'integer',
        'session_date' => 'datetime',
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
}
