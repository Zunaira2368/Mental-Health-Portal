<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthCredentialsTest extends TestCase
{
    use RefreshDatabase;

    public function test_patient_login_uses_the_password_sent_during_creation(): void
    {
        $password = 'Patient@12345';

        $response = $this->postJson('/api/patients', [
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'age' => 24,
            'contact_number' => '1234567890',
            'gender' => 'Female',
            'therapist_id' => null,
            'appointment_time' => null,
            'password' => $password,
            'must_change_password' => true,
        ]);

        $response->assertStatus(201);

        $loginResponse = $this->postJson('/api/auth/login', [
            'email' => 'jane@example.com',
            'password' => $password,
        ]);

        $loginResponse->assertStatus(200);
        $loginResponse->assertJsonPath('success', true);
        $loginResponse->assertJsonPath('user.email', 'jane@example.com');
    }
}
