<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Insert default admin if not exists
        $adminExists = DB::table('admin')->where('email', 'admin@mindcare.com')->exists();

        if (!$adminExists) {
            DB::table('admin')->insert([
                'name' => 'Center Admin',
                'email' => 'admin@mindcare.com',
                'password' => 'Admin@123', // Plain text for demo (hash in production)
                'created_at' => now(),
            ]);
        }

        // You can add more seeders for therapists and patients here
        // $this->call([
        //     TherapistSeeder::class,
        //     PatientSeeder::class,
        // ]);
    }
}
