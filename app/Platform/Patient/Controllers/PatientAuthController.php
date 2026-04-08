<?php

declare(strict_types=1);

namespace App\Platform\Patient\Controllers;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use PDO;
use PDOException;

class PatientAuthController extends Controller
{
    public function __construct(Request $request, Response $response)
    {
        parent::__construct($request, $response);
    }

    /**
     * POST /api/patient/login
     * Body: { "identifier": "email_or_phone", "password": "..." }
     */
    public function login(): void
    {
        $body       = $this->request->body();
        $identifier = trim($body['identifier'] ?? '');
        $password   = $body['password']        ?? '';

        if ($identifier === '' || $password === '') {
            $this->response->error([
                'code'    => 'VALIDATION_ERROR',
                'message' => 'Email/phone and password are required.',
                'details' => []
            ], 400);
            return;
        }

        $pdo = $this->getConnection();

        $stmt = $pdo->prepare(
            'SELECT id, full_name, email, phone_number, password
             FROM patient_reg
             WHERE email = :identifier OR phone_number = :identifier
             LIMIT 1'
        );
        $stmt->execute([':identifier' => $identifier]);
        $patient = $stmt->fetch();

        if (!$patient) {
            $this->response->error([
                'code'    => 'NOT_FOUND',
                'message' => 'User not found.',
                'details' => []
            ], 401);
            return;
        }

        if (!password_verify($password, $patient['password'])) {
            $this->response->error([
                'code'    => 'UNAUTHORIZED',
                'message' => 'Invalid credentials.',
                'details' => []
            ], 401);
            return;
        }

        $token = $this->generateToken((int)$patient['id']);

        $this->response->success([
            'token'   => $token,
            'patient' => [
                'id'    => $patient['id'],
                'name'  => $patient['full_name'],
                'email' => $patient['email'],
            ],
        ]);
    }

    // ── Helpers ──────────────────────────────────────────────────────────

    private function getConnection(): PDO
    {
        $config = require BASE_PATH . '/app/Config/config.php';
        $db     = $config['database'];

        try {
            $dsn = sprintf(
                'mysql:host=%s;port=%d;dbname=%s;charset=%s',
                $db['host'], $db['port'], $db['name'], $db['charset']
            );
            return new PDO($dsn, $db['user'], $db['pass'], $db['options']);
        } catch (PDOException $e) {
            error_log('Patient login DB error: ' . $e->getMessage());
            $this->response->error([
                'code'    => 'SERVER_ERROR',
                'message' => 'Server error. Please try again later.',
                'details' => []
            ], 500);
            exit;
        }
    }

    private function generateToken(int $patientId): string
    {
        $config  = require BASE_PATH . '/app/Config/config.php';
        $secret  = $config['jwt']['secret'];
        $expiry  = $config['jwt']['expiry'];

        $header  = rtrim(base64_encode(json_encode(['alg' => 'HS256', 'typ' => 'JWT'])), '=');
        $payload = rtrim(base64_encode(json_encode([
            'sub'  => $patientId,
            'role' => 'patient',
            'iat'  => time(),
            'exp'  => time() + $expiry,
        ])), '=');

        $signature = rtrim(base64_encode(
            hash_hmac('sha256', "$header.$payload", $secret, true)
        ), '=');

        return "$header.$payload.$signature";
    }
}
