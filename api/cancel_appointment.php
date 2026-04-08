<?php
/**
 * Cancel Appointment API
 * POST /HMS/api/cancel_appointment.php
 * Body: { "appointment_id": number }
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

$data           = json_decode(file_get_contents('php://input'), true);
$appointment_id = (int)($data['appointment_id'] ?? 0);

if (!$appointment_id) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Appointment ID is required.']);
    exit;
}

$conn = new mysqli('localhost', 'root', '', 'hms');
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database connection failed.']);
    exit;
}
$conn->set_charset('utf8mb4');

$stmt = $conn->prepare('DELETE FROM patient_appointments WHERE id = ?');
$stmt->bind_param('i', $appointment_id);

if (!$stmt->execute()) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to cancel appointment.']);
    $stmt->close();
    $conn->close();
    exit;
}

$affected = $stmt->affected_rows;
$stmt->close();
$conn->close();

if ($affected === 0) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Appointment not found.']);
    exit;
}

echo json_encode(['success' => true, 'message' => 'Appointment cancelled successfully.']);
