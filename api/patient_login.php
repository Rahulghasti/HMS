<?php
/**
 * Patient Login API
 * POST /api/patient_login.php
 * Body: { "identifier": "email_or_phone", "password": "..." }
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// ── Parse input ────────────────────────────────────────────────────────────
$body       = json_decode(file_get_contents('php://input'), true);
$identifier = trim($body['identifier'] ?? '');
$password   = $body['password']        ?? '';

if ($identifier === '' || $password === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Email/phone and password are required.']);
    exit;
}

// ── DB connection (MySQLi, XAMPP defaults) ─────────────────────────────────
$conn = new mysqli('localhost', 'root', '', 'hms');

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database connection failed.']);
    exit;
}

$conn->set_charset('utf8mb4');

// ── Lookup by email OR phone_number ────────────────────────────────────────
$stmt = $conn->prepare(
    'SELECT full_name, email, phone_number, password
     FROM patient_reg
     WHERE email = ? OR phone_number = ?
     LIMIT 1'
);

$stmt->bind_param('ss', $identifier, $identifier);
$stmt->execute();
$result = $stmt->get_result();
$patient = $result->fetch_assoc();
$stmt->close();

if (!$patient) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'User not found.']);
    $conn->close();
    exit;
}

if (!password_verify($password, $patient['password'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Invalid credentials.']);
    $conn->close();
    exit;
}

$conn->close();

echo json_encode([
    'success' => true,
    'patient' => [
        'name'  => $patient['full_name'],
        'email' => $patient['email'],
    ],
]);
