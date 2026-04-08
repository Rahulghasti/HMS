<?php
/**
 * Reschedule Appointment API
 * POST /HMS/api/reschedule_appointment.php
 * Body: { appointment_id, doctor_name, appointment_date, time_slot, reason }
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

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// ── Parse input ────────────────────────────────────────────────────────────
$data             = json_decode(file_get_contents('php://input'), true);
$appointment_id   = (int)($data['appointment_id']   ?? 0);
$doctor_name      = trim($data['doctor_name']        ?? '');
$appointment_date = trim($data['appointment_date']   ?? '');
$time_slot        = trim($data['time_slot']          ?? '');
$reason           = trim($data['reason']             ?? '');

// ── Validation ─────────────────────────────────────────────────────────────
if (!$appointment_id) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Appointment ID is required.']);
    exit;
}

$missing = [];
if (!$doctor_name)      $missing[] = 'doctor name';
if (!$appointment_date) $missing[] = 'appointment date';
if (!$time_slot)        $missing[] = 'time slot';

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

// ── DB connection ──────────────────────────────────────────────────────────
$conn = new mysqli('localhost', 'root', '', 'hms');
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database connection failed.']);
    exit;
}
$conn->set_charset('utf8mb4');

// ── Update ─────────────────────────────────────────────────────────────────
// doctor_name(s) appointment_date(s) time_slot(s) reason(s) id(i) = ssssi
$stmt = $conn->prepare(
    'UPDATE patient_appointments
     SET doctor_name = ?, appointment_date = ?, time_slot = ?, reason = ?, status = "pending"
     WHERE id = ?'
);
$stmt->bind_param('ssssi', $doctor_name, $appointment_date, $time_slot, $reason, $appointment_id);

if (!$stmt->execute()) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Update failed: ' . $stmt->error]);
    $stmt->close();
    $conn->close();
    exit;
}

if ($stmt->affected_rows === 0) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Appointment not found.']);
    $stmt->close();
    $conn->close();
    exit;
}

$stmt->close();
$conn->close();

echo json_encode(['success' => true, 'message' => 'Appointment rescheduled successfully!']);
