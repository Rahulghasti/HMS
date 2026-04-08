<?php
/**
 * Book Appointment API
 * POST /HMS/api/book_appointment.php
 */

ini_set('display_errors', 0); // never leak HTML errors into JSON response
error_reporting(E_ALL);

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

// Catch any unexpected fatal and return JSON
set_exception_handler(function (Throwable $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
    exit;
});

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// ── Parse input ────────────────────────────────────────────────────────────
$data             = json_decode(file_get_contents('php://input'), true);
$identifier       = trim($data['patient_identifier'] ?? '');
$department       = trim($data['department']         ?? '');
$doctor_name      = trim($data['doctor_name']        ?? '');
$appointment_date = trim($data['appointment_date']   ?? '');
$time_slot        = trim($data['time_slot']          ?? '');
$visit_type       = trim($data['visit_type']         ?? 'new');
$reason           = trim($data['reason']             ?? '');

// ── Validation ─────────────────────────────────────────────────────────────
if (!$identifier) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Not authenticated. Please log in.']);
    exit;
}

$missing = [];
if (!$department)       $missing[] = 'department';
if (!$doctor_name)      $missing[] = 'doctor';
if (!$appointment_date) $missing[] = 'appointment date';
if (!$time_slot)        $missing[] = 'time slot';
if (!$reason)           $missing[] = 'reason';

if (!empty($missing)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Missing: ' . implode(', ', $missing)]);
    exit;
}

if (strtotime($appointment_date) < strtotime(date('Y-m-d'))) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Appointment date cannot be in the past.']);
    exit;
}

$visit_type = in_array($visit_type, ['new', 'followup']) ? $visit_type : 'new';

// ── DB connection ──────────────────────────────────────────────────────────
$conn = new mysqli('localhost', 'root', '', 'hms');
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database connection failed.']);
    exit;
}
$conn->set_charset('utf8mb4');

// ── Insert ─────────────────────────────────────────────────────────────────
$stmt = $conn->prepare(
    'INSERT INTO patient_appointments
        (patient_email, department, doctor_name, appointment_date, time_slot, visit_type, reason)
     VALUES (?, ?, ?, ?, ?, ?, ?)'
);

if (!$stmt) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Prepare failed: ' . $conn->error]);
    $conn->close();
    exit;
}

$stmt->bind_param('sssssss',
    $identifier,
    $department,
    $doctor_name,
    $appointment_date,
    $time_slot,
    $visit_type,
    $reason
);

if (!$stmt->execute()) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Insert failed: ' . $stmt->error]);
    $stmt->close();
    $conn->close();
    exit;
}

$stmt->close();
$conn->close();

echo json_encode(['success' => true, 'message' => 'Appointment booked successfully!']);
