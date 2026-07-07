<?php
try {
    $dbh = new PDO('mysql:host=127.0.0.1;dbname=mentalhealthdb;charset=utf8', 'root', '');
    $stmt = $dbh->query('SELECT id, user_id, name FROM therapist ORDER BY id LIMIT 1');
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    echo json_encode($row, JSON_PRETTY_PRINT);
} catch (Exception $e) {
    echo 'ERROR: '.$e->getMessage();
}
