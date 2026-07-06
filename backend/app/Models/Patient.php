<?php

// namespace App\Models;

// use Illuminate\Database\Eloquent\Factories\HasFactory;
// use Illuminate\Database\Eloquent\Model;

// class Patient extends Model
// {
//     use HasFactory;

//     protected $table = 'patient';

//     public $timestamps = false;

//     protected $fillable = [
//         'name',
//         'email',
//         'password',
//         'age',
//         'contact_number',
//         'gender',
//         'therapist_id',
//         'appointment_time',
//         'profile_image',
//         'must_change_password',
//         'created_at',
//     ];

//     protected $hidden = [
//         'password',
//     ];

//     protected $casts = [
//         'age' => 'integer',
//         'therapist_id' => 'integer',
//         'must_change_password' => 'boolean',
//         'appointment_time' => 'datetime',
//         'created_at' => 'datetime',
//     ];

//     public function therapist()
//     {
//         return $this->belongsTo(Therapist::class, 'therapist_id');
//     }

//     public function sessions()
//     {
//         return $this->hasMany(Session::class, 'patient_id');
//     }

//     public function dailyWellbeing()
//     {
//         return $this->hasMany(DailyWellbeing::class, 'patient_id');
//     }

//     public function appointments()
//     {
//         return $this->hasMany(Appointment::class, 'patient_id');
//     }
// }




namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Patient extends Model
{
    use HasFactory;

    protected $table = 'patient';
    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'name',
        'age',
        'contact_number',
        'gender',
        'therapist_id',
        'appointment_time',
        'profile_image',
        'must_change_password',
        'created_at',
    ];

    protected $casts = [
        'age' => 'integer',
        'therapist_id' => 'integer',
        'must_change_password' => 'boolean',
        'appointment_time' => 'datetime',
        'created_at' => 'datetime',
    ];

    public function therapist()
    {
        return $this->belongsTo(Therapist::class, 'therapist_id');
    }

    public function sessions()
    {
        return $this->hasMany(Session::class, 'patient_id');
    }

    public function dailyWellbeing()
    {
        return $this->hasMany(DailyWellbeing::class, 'patient_id');
    }

    public function appointments()
    {
        return $this->hasMany(Appointment::class, 'patient_id');
    }
}