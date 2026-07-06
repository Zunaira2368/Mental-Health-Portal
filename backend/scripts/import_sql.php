<?php
// Usage: php import_sql.php --host=127.0.0.1 --user=root --pass="" --db=mentalhealthdb --file="C:\path\to\file.sql"
$options = getopt('', ['host:', 'user:', 'pass::', 'db:', 'file:']);
if (!isset($options['host'], $options['user'], $options['db'], $options['file'])) {
    echo "Missing required args.\n";
    echo "Usage: php import_sql.php --host=HOST --user=USER --pass=PASS --db=DB --file=FILE\n";
    exit(1);
}
$host = $options['host'];
$user = $options['user'];
$pass = $options['pass'] ?? '';
$db   = $options['db'];
$file = $options['file'];

if (!file_exists($file)) {
    echo "SQL file not found: $file\n";
    exit(2);
}

$sql = file_get_contents($file);
if ($sql === false) {
    echo "Failed to read SQL file.\n";
    exit(3);
}

$mysqli = new mysqli($host, $user, $pass, $db);
if ($mysqli->connect_error) {
    echo "Connect Error ({$mysqli->connect_errno}): {$mysqli->connect_error}\n";
    exit(4);
}

// Disable autocommit for speed
$mysqli->autocommit(false);

// Split statements by semicolon followed by newline to avoid splitting inside procedures
$queries = preg_split('/;\s*\n/', $sql);
$errors = 0;
foreach ($queries as $q) {
    $q = trim($q);
    if ($q === '') continue;
    if (!$mysqli->query($q)) {
        echo "Error executing query: " . $mysqli->error . "\n";
        $errors++;
        // continue to attempt remaining statements
    }
}

if ($errors === 0) {
    $mysqli->commit();
    echo "Import completed successfully.\n";
} else {
    $mysqli->rollback();
    echo "Import finished with $errors errors; rolled back.\n";
}

$mysqli->close();
exit($errors === 0 ? 0 : 5);
