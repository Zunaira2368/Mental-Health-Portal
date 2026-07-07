<?php
$url = 'http://127.0.0.1:8000/api/sessions';
$data = [
    'patient_id' => 2,
    'therapist_id' => 6,
    'rating' => 7,
    'notes' => 'UI test session via PHP',
    'session_date' => '2026-07-07 12:00:00',
];
$options = [
    'http' => [
        'method' => 'POST',
        'header' => "Content-Type: application/json\r\n",
        'content' => json_encode($data),
        'ignore_errors' => true,
    ],
];
$context = stream_context_create($options);
$response = file_get_contents($url, false, $context);
echo "STATUS: ";
if (isset($http_response_header)) {
    foreach ($http_response_header as $h) {
        if (stripos($h, 'HTTP/') === 0) {
            echo $h . "\n";
            break;
        }
    }
}
echo $response;
