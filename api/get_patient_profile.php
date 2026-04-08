<?php
/**
 * Get Patient Profile API
 * GET /HMS/api/get_patient_profile.php
 * Reads identifier (email or phone) from query param or session
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// ── Get identifier passed from frontend ────────────────────────────────────
$identifier = trim($_GET['identifier'] ?? '');

if ($identifier === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Identifier is required.']);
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

// ── Query patient_reg by email OR phone_number ─────────────────────────────
$stmt = $conn->prepare(
    'SELECT full_name, phone_number, email, address, age
     FROM patient_reg
     WHERE email = ? OR phone_number = ?
     LIMIT 1'
);

$stmt->bind_param('ss', $identifier, $identifier);
$stmt->execute();
$result = $stmt->get_result();
$patient = $result->fetch_assoc();
$stmt->close();
$conn->close();

if (!$patient) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Patient not found.']);
    exit;
}

echo json_encode([
    'success' => true,
    'patient' => [
        'full_name'    => $patient['full_name'],
        'phone_number' => $patient['phone_number'],
        'email'        => $patient['email'],
        'address'      => $patient['address']  ?? '—',
        'age'          => $patient['age']       ?? '—',
    ]
]);
