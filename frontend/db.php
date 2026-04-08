<?php
/**
 * Database Connection (MySQLi)
 * XAMPP default credentials
 */

$host     = 'localhost';
$user     = 'root';
$password = '';
$database = 'hms'; // change to your database name

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    die(json_encode([
        'success' => false,
        'message' => 'Database connection failed: ' . $conn->connect_error
    ]));
}

$conn->set_charset('utf8mb4');
