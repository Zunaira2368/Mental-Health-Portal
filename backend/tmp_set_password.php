<?php
$uid = $argv[1] ?? 7;
$plain = $argv[2] ?? 'Test@123';
try {
    $dbh = new PDO('mysql:host=127.0.0.1;dbname=mentalhealthdb;charset=utf8', 'root', '');
    $hash = password_hash($plain, PASSWORD_BCRYPT);
    $stmt = $dbh->prepare('UPDATE users SET password = ? WHERE id = ?');
    $stmt->execute([$hash, $uid]);
    echo "OK\n";
} catch (Exception $e) {
    echo 'ERROR: '.$e->getMessage();
}
