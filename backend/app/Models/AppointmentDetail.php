<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AppointmentDetail extends Model
{
    use HasFactory;

    protected $table = 'appointment_details';

    public $timestamps = false;

    protected $fillable = [
        'appointment_id',
        'detail_type',
        'detail_value',
        'created_at',
    ];

    protected $casts = [
        'appointment_id' => 'integer',
        'created_at' => 'datetime',
    ];

    public function appointment()
    {
        return $this->belongsTo(Appointment::class, 'appointment_id');
    }
}
