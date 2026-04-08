<?php
/**
 * Change Patient Password API
 * POST /HMS/api/change_patient_password.php
 * Body: { identifier, current_password, new_password }
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

$body             = json_decode(file_get_contents('php://input'), true);
$identifier       = trim($body['identifier']       ?? '');
$current_password = $body['current_password']      ?? '';
$new_password     = $body['new_password']          ?? '';

if ($identifier === '' || $current_password === '' || $new_password === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'All fields are required.']);
    exit;
}
if (strlen($new_password) < 6) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'New password must be at least 6 characters.']);
    exit;
}

$conn = new mysqli('localhost', 'root', '', 'hms');
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database connection failed.']);
    exit;
}
$conn->set_charset('utf8mb4');

// Fetch current hash
$stmt = $conn->prepare('SELECT password FROM patient_reg WHERE email = ? OR phone_number = ? LIMIT 1');
$stmt->bind_param('ss', $identifier, $identifier);
$stmt->execute();
$row = $stmt->get_result()->fetch_assoc();
$stmt->close();

if (!$row) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Patient not found.']);
    $conn->close();
    exit;
}

if (!password_verify($current_password, $row['password'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Current password is incorrect.']);
    $conn->close();
    exit;
}

$newHash = password_hash($new_password, PASSWORD_DEFAULT);
$stmt = $conn->prepare('UPDATE patient_reg SET password = ? WHERE email = ? OR phone_number = ?');
$stmt->bind_param('sss', $newHash, $identifier, $identifier);
$stmt->execute();
$stmt->close();
$conn->close();

echo json_encode(['success' => true, 'message' => 'Password changed successfully.']);
