<?php
/**
 * Patient Registration Handler
 * Receives POST from Patient_register.html
 */

// ── DB connection (MySQLi, XAMPP defaults) ─────────────────────────────────
$host     = 'localhost';
$user     = 'root';
$password = '';
$database = 'hms'; // change if your DB name differs

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    showError('Database connection failed. Please try again later.');
}

$conn->set_charset('utf8mb4');

// ── Collect & sanitize inputs ──────────────────────────────────────────────
$full_name        = trim($_POST['full_name']        ?? '');
$phone_number     = trim($_POST['phone_number']     ?? '');
$email            = trim($_POST['email']            ?? '');
$password         = $_POST['password']              ?? '';
$confirm_password = $_POST['confirm_password']      ?? '';
$address          = trim($_POST['address']          ?? '');
$age              = (int)($_POST['age']             ?? 0);
$height_cm        = (float)($_POST['height_cm']     ?? 0);
$weight_kg        = (float)($_POST['weight_kg']     ?? 0);
$guardian_name    = trim($_POST['guardian_name']    ?? '') ?: null;
$guardian_phone   = trim($_POST['guardian_phone']   ?? '') ?: null;
$guardian_address = trim($_POST['guardian_address'] ?? '') ?: null;

$errors = [];

// ── Validation ─────────────────────────────────────────────────────────────
if ($full_name === '')    $errors[] = 'Full name is required.';
if ($phone_number === '') $errors[] = 'Phone number is required.';
if ($email === '')        $errors[] = 'Email is required.';
elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Invalid email address.';
if ($password === '')     $errors[] = 'Password is required.';
elseif ($password !== $confirm_password) $errors[] = 'Passwords do not match.';
if ($address === '')      $errors[] = 'Address is required.';
if ($age <= 0)            $errors[] = 'Age must be greater than 0.';
if ($height_cm <= 0)      $errors[] = 'Height must be greater than 0.';
if ($weight_kg <= 0)      $errors[] = 'Weight must be greater than 0.';

if (!empty($errors)) {
    showError(implode('<br>', array_map('htmlspecialchars', $errors)));
}

// ── Duplicate check ────────────────────────────────────────────────────────
$check = $conn->prepare('SELECT phone_number FROM patient_reg WHERE phone_number = ? OR email = ? LIMIT 1');

if (!$check) {
    showError('Server error. Please try again later.');
}

$check->bind_param('ss', $phone_number, $email);
$check->execute();
$check->store_result();

if ($check->num_rows > 0) {
    $check->close();
    $conn->close();
    showError('User already registered with this phone/email. <a href="Patient_portal.html">Log in instead</a>.');
}

$check->close();

// ── Hash password ──────────────────────────────────────────────────────────
$passwordHash = password_hash($password, PASSWORD_DEFAULT);

// ── Insert with prepared statement ────────────────────────────────────────
$sql = '
    INSERT INTO patient_reg
        (full_name, phone_number, email, password, address,
         age, height_cm, weight_kg,
         guardian_name, guardian_phone, guardian_address)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
';

$stmt = $conn->prepare($sql);

if (!$stmt) {
    showError('Server error. Please try again later.');
}

$stmt->bind_param(
    'ssssssiidss',
    $full_name,
    $phone_number,
    $email,
    $passwordHash,
    $address,
    $age,
    $height_cm,
    $weight_kg,
    $guardian_name,
    $guardian_phone,
    $guardian_address
);

if ($stmt->execute()) {
    $stmt->close();
    $conn->close();
    header('Location: Patient_portal.html?registered=1');
    exit;
}

$err = ($conn->errno === 1062)
    ? 'Email or phone number is already registered.'
    : 'Registration failed. Please try again.';

$stmt->close();
$conn->close();
showError($err);

// ── Helper ─────────────────────────────────────────────────────────────────
function showError(string $message): void
{
    echo "<!DOCTYPE html>
<html lang='en'><head>
  <meta charset='UTF-8'>
  <meta http-equiv='refresh' content='5;url=Patient_register.html'>
  <title>Error</title>
  <style>
    body { font-family:'Segoe UI',sans-serif; background:#f7f9fc; margin:0; }
    .box { max-width:480px; margin:100px auto; padding:30px; background:#fef2f2;
           border:1px solid #fca5a5; border-radius:12px; text-align:center; }
    h3   { color:#dc2626; margin-bottom:12px; }
    a    { color:#1e4fa1; font-weight:600; text-decoration:none; }
    p    { color:#374151; }
  </style>
</head><body>
  <div class='box'>
    <h3>Registration Error</h3>
    <p>$message</p>
    <p><a href='Patient_register.html'>← Go back and fix errors</a></p>
    <p style='font-size:13px;color:#9ca3af'>Redirecting in 5 seconds…</p>
  </div>
</body></html>";
    exit;
}
