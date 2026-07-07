<?php

// namespace App\Models;

// use Illuminate\Database\Eloquent\Factories\HasFactory;
// use Illuminate\Database\Eloquent\Model;

// class Therapist extends Model
// {
//     use HasFactory;

//     protected $table = 'therapist';

//     public $timestamps = false;

//     protected $fillable = [
//         'user_id',
//         'name',
//         'email',
//         'password',
//         'age',
//         'contact_number',
//         'gender',
//         'qualification',
//         'profile_image',
//         'must_change_password',
//         'created_at',
//     ];

//     protected $hidden = [
//         'password',
//     ];

//     protected $casts = [
//         'age' => 'integer',
//         'must_change_password' => 'boolean',
//         'created_at' => 'datetime',
//     ];

//     public function patients()
//     {
//         return $this->hasMany(Patient::class, 'therapist_id');
//     }

//     public function sessions()
//     {
//         return $this->hasMany(Session::class, 'therapist_id');
//     }
// }






namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Therapist extends Model
{
    use HasFactory;

    protected $table = 'therapist';
    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'name',
        'gender',
        'specialization',
        'experience_years',
        'age',
        'must_change_password',
        'profile_image',
        'contact_number',
    ];

    protected $casts = [
        'age' => 'integer',
        'experience_years' => 'integer',
        'must_change_password' => 'boolean',
    ];

    protected $appends = ['qualification', 'email'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function patients()
    {
        return $this->hasMany(Patient::class, 'therapist_id');
    }

    public function sessions()
    {
        return $this->hasMany(Session::class, 'therapist_id');
    }

    public function getQualificationAttribute(): ?string
    {
        return $this->specialization ?? $this->attributes['qualification'] ?? null;
    }

    public function getEmailAttribute(): ?string
    {
        return $this->user?->email ?? $this->attributes['email'] ?? null;
    }
}