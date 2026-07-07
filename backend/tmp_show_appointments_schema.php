<?php
try {
    $dbh = new PDO('mysql:host=127.0.0.1;dbname=mentalhealthdb;charset=utf8', 'root', '');
    $stmt = $dbh->query('SHOW CREATE TABLE appointments');
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    echo $row['Create Table'] ?? json_encode($row, JSON_PRETTY_PRINT);
} catch (Exception $e) {
    echo 'ERROR: '.$e->getMessage();
}
