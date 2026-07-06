<?php

// namespace App\Models;

// use Illuminate\Database\Eloquent\Factories\HasFactory;
// use Illuminate\Database\Eloquent\Model;

// class Admin extends Model
// {
//     use HasFactory;

//     protected $table = 'admin';

//     public $timestamps = false;

//     protected $fillable = [
//         'name',
//         'email',
//         'password',
//         'created_at',
//     ];

//     protected $hidden = [
//         'password',
//     ];

//     protected $casts = [
//         'created_at' => 'datetime',
//     ];
// }


namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Admin extends Model
{
    use HasFactory;

    protected $table = 'admin';

    // Timestamps true kar dein kyunki humne database mein columns add kiye hain
    public $timestamps = true; 

    // user_id add karna zaroori hai
    protected $fillable = [
        'user_id', 
        'name',
    ];

    // Password aur email yahan se hata dein, ye users table mein hain
}