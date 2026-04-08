<?php
/**
 * Patient Registration API
 * POST /api/patient_register.php
 */

declare(strict_types=1);

require_once __DIR__ . '/../vendor/autoload.php';

use Dotenv\Dotenv;

$dotenv = Dotenv::createImmutable(__DIR__ . '/../');
$dotenv->safeLoad();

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

$body = json_decode(file_get_contents('php://input'), true);

// Required fields
$required = ['full_name', 'phone_number', 'email', 'password', 'address', 'age', 'height_cm', 'weight_kg'];
foreach ($required as $field) {
    if (empty($body[$field])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => "Field '$field' is required."]);
        exit;
    }
}

$full_name        = trim($body['full_name']);
$phone_number     = trim($body['phone_number']);
$email            = trim($body['email']);
$password         = $body['password'];
$address          = trim($body['address']);
$age              = (int)$body['age'];
$height_cm        = (float)$body['height_cm'];
$weight_kg        = (float)$body['weight_kg'];
$guardian_name    = trim($body['guardian_name']    ?? '') ?: null;
$guardian_phone   = trim($body['guardian_phone']   ?? '') ?: null;
$guardian_address = trim($body['guardian_address'] ?? '') ?: null;

// Basic value validation
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid email address.']);
    exit;
}
if ($age <= 0 || $height_cm <= 0 || $weight_kg <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Age, height, and weight must be greater than 0.']);
    exit;
}

// Hash password — never store plain text
$passwordHash = password_hash($password, PASSWORD_DEFAULT);

// DB connection
$config = require __DIR__ . '/../app/Config/config.php';
$db     = $config['database'];

try {
    $dsn = sprintf(
        'mysql:host=%s;port=%d;dbname=%s;charset=%s',
        $db['host'], $db['port'], $db['name'], $db['charset']
    );
    $pdo = new PDO($dsn, $db['user'], $db['pass'], $db['options']);
} catch (PDOException $e) {
    error_log('Patient register DB error: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Server error. Please try again later.']);
    exit;
}

// Insert using prepared statement
$sql = '
    INSERT INTO patient_reg
        (full_name, phone_number, email, password, address, age, height_cm, weight_kg,
         guardian_name, guardian_phone, guardian_address)
    VALUES
        (:full_name, :phone_number, :email, :password, :address, :age, :height_cm, :weight_kg,
         :guardian_name, :guardian_phone, :guardian_address)
';

try {
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':full_name'        => $full_name,
        ':phone_number'     => $phone_number,
        ':email'            => $email,
        ':password'         => $passwordHash,
        ':address'          => $address,
        ':age'              => $age,
        ':height_cm'        => $height_cm,
        ':weight_kg'        => $weight_kg,
        ':guardian_name'    => $guardian_name,
        ':guardian_phone'   => $guardian_phone,
        ':guardian_address' => $guardian_address,
    ]);

    echo json_encode(['success' => true, 'message' => 'Registration successful.']);

} catch (PDOException $e) {
    // Duplicate email or phone
    if ($e->getCode() === '23000') {
        http_response_code(409);
        echo json_encode(['success' => false, 'message' => 'Email or phone number already registered.']);
    } else {
        error_log('Patient register insert error: ' . $e->getMessage());
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Registration failed. Please try again.']);
    }
}
