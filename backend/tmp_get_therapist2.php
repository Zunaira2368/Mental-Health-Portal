<?php
try {
    $dbh = new PDO('mysql:host=127.0.0.1;dbname=mentalhealthdb;charset=utf8', 'root', '');
    $stmt = $dbh->query("SELECT id, user_id, name, qualification, created_at FROM therapist LIMIT 10");
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($rows, JSON_PRETTY_PRINT);
} catch (Exception $e) {
    echo 'ERROR: '.$e->getMessage();
}
