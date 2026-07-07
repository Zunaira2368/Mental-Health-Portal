<?php
try {
    $dbh = new PDO('mysql:host=127.0.0.1;dbname=mentalhealthdb;charset=utf8', 'root', '');
    $result = [];
    $stmt = $dbh->query('SELECT id, user_id, name, email FROM therapist ORDER BY id');
    $result['therapists'] = $stmt->fetchAll(PDO::FETCH_ASSOC);
    $stmt = $dbh->query('SELECT id, user_id, name, contact_number FROM patient ORDER BY id');
    $result['patients'] = $stmt->fetchAll(PDO::FETCH_ASSOC);
    $stmt = $dbh->prepare('SELECT * FROM appointments WHERE patient_id = ? OR therapist_id = ? ORDER BY id DESC LIMIT 10');
    $stmt->execute([3, 9]);
    $result['appointments'] = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($result, JSON_PRETTY_PRINT);
} catch (Exception $e) {
    echo 'ERROR: ' . $e->getMessage();
}
