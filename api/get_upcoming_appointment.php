<?php
/**
 * Get Upcoming Appointment API
 * POST /HMS/api/get_upcoming_appointment.php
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

// ── Query next upcoming appointment ───────────────────────────────────────
$stmt = $conn->prepare(
    'SELECT id, doctor_name, department, appointment_date, time_slot, status
     FROM patient_appointments
     WHERE patient_email = ?
       AND appointment_date >= CURDATE()
     ORDER BY appointment_date ASC, time_slot ASC
     LIMIT 1'
);
$stmt->bind_param('s', $identifier);
$stmt->execute();
$row = $stmt->get_result()->fetch_assoc();
$stmt->close();
$conn->close();

if (!$row) {
    echo json_encode(['success' => false, 'message' => 'No upcoming appointments.']);
    exit;
}

// Format date parts for the date-box UI
$dateObj = new DateTime($row['appointment_date']);

echo json_encode([
    'success'     => true,
    'appointment' => [
        'id'               => (int)$row['id'],
        'doctor_name'      => $row['doctor_name'],
        'department'       => $row['department'],
        'appointment_date' => $dateObj->format('F j, Y'),
        'appointment_date_raw' => $row['appointment_date'], // Y-m-d for the date input
        'day'              => $dateObj->format('d'),
        'month'            => strtoupper($dateObj->format('M')),
        'time_slot'        => $row['time_slot'],
        'status'           => $row['status'] ?? 'pending',
    ],
]);
