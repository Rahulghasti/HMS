<?php
/**
 * Forgot Password API
 * POST /HMS/api/forgot_password.php
 * Body: { "identifier": "email_or_phone" }
 */

ini_set('display_errors', 0);
error_reporting(E_ALL);

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

set_exception_handler(function (Throwable $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
    exit;
});

$data       = json_decode(file_get_contents('php://input'), true);
$identifier = trim($data['identifier'] ?? '');

if (!$identifier) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Email or phone number is required.']);
    exit;
}

$conn = new mysqli('localhost', 'root', '', 'hms');
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database connection failed.']);
    exit;
}
$conn->set_charset('utf8mb4');

$stmt = $conn->prepare('SELECT * FROM patient_reg WHERE email = ? OR phone_number = ? LIMIT 1');
$stmt->bind_param('ss', $identifier, $identifier);
$stmt->execute();
$row = $stmt->get_result()->fetch_assoc();
$stmt->close();
$conn->close();

if (!$row) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'User not found.']);
    exit;
}

echo json_encode(['success' => true, 'message' => 'User verified. You can now reset your password.']);
