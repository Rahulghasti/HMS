<?php
/**
 * Update Patient Profile API
 * POST /HMS/api/update_patient_profile.php
 * Body: { identifier, full_name, phone_number, email, address, age }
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

$body       = json_decode(file_get_contents('php://input'), true);
$identifier = trim($body['identifier']   ?? '');
$full_name  = trim($body['full_name']    ?? '');
$phone      = trim($body['phone_number'] ?? '');
$email      = trim($body['email']        ?? '');
$address    = trim($body['address']      ?? '');
$age        = (int)($body['age']         ?? 0);

// ── Validation ─────────────────────────────────────────────────────────────
if ($identifier === '') {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Not authenticated.']);
    exit;
}
if ($full_name === '' || $phone === '' || $email === '' || $address === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'All fields are required.']);
    exit;
}
if ($age <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Age must be greater than 0.']);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid email address.']);
    exit;
}

// ── DB connection ──────────────────────────────────────────────────────────
$conn = new mysqli('localhost', 'root', '', 'hms');
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database connection failed.']);
    exit;
}
$conn->set_charset('utf8mb4');

// ── Update ─────────────────────────────────────────────────────────────────
// Params: full_name(s) phone(s) email(s) address(s) age(i) identifier(s) identifier(s) = ssssiss
$stmt = $conn->prepare(
    'UPDATE patient_reg
     SET full_name = ?, phone_number = ?, email = ?, address = ?, age = ?
     WHERE email = ? OR phone_number = ?'
);
$stmt->bind_param('ssssiss', $full_name, $phone, $email, $address, $age, $identifier, $identifier);

if (!$stmt->execute()) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Update failed. Please try again.']);
    $stmt->close();
    $conn->close();
    exit;
}

$affected = $stmt->affected_rows;
$stmt->close();
$conn->close();

if ($affected === 0) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'No matching patient record found.']);
    exit;
}

// Update localStorage identifier if email/phone changed
echo json_encode([
    'success'    => true,
    'message'    => 'Profile updated successfully.',
    'identifier' => $email, // return new identifier (email)
]);
