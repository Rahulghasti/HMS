-- Super Admin Hospital Management System Database Schema
-- MySQL/MariaDB

-- Platform Super Admins
CREATE TABLE IF NOT EXISTS platform_super_admins (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    is_active TINYINT(1) DEFAULT 1,
    last_login_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Hospitals
CREATE TABLE IF NOT EXISTS hospitals (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    hospital_code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    address_line1 VARCHAR(255) NOT NULL,
    address_line2 VARCHAR(255) NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    country VARCHAR(100) DEFAULT 'India',
    postal_code VARCHAR(20) NULL,
    logo_url VARCHAR(500) NULL,
    website VARCHAR(255) NULL,
    status ENUM('PENDING', 'ACTIVE', 'INACTIVE', 'DELETED') DEFAULT 'PENDING',
    created_by INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    deleted_by INT UNSIGNED NULL,
    INDEX idx_hospital_code (hospital_code),
    INDEX idx_email (email),
    INDEX idx_status (status),
    INDEX idx_deleted_at (deleted_at),
    INDEX idx_city (city),
    INDEX idx_state (state)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Subscription Plans
CREATE TABLE IF NOT EXISTS subscription_plans (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT NULL,
    price DECIMAL(10, 2) NOT NULL,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Subscription Plan Modules
CREATE TABLE IF NOT EXISTS subscription_plan_modules (
    plan_id INT UNSIGNED NOT NULL,
    module_code VARCHAR(50) NOT NULL,
    PRIMARY KEY (plan_id, module_code),
    FOREIGN KEY (plan_id) REFERENCES subscription_plans(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Hospital Subscriptions
CREATE TABLE IF NOT EXISTS hospital_subscriptions (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    hospital_id INT UNSIGNED NOT NULL,
    plan_id INT UNSIGNED NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    billing_cycle ENUM('MONTHLY', 'ANNUAL') DEFAULT 'MONTHLY',
    amount DECIMAL(10, 2) NOT NULL,
    payment_status ENUM('PENDING', 'PAID', 'FAILED') DEFAULT 'PENDING',
    payment_reference VARCHAR(255) NULL,
    auto_renew TINYINT(1) DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_by INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE,
    FOREIGN KEY (plan_id) REFERENCES subscription_plans(id),
    INDEX idx_hospital_id (hospital_id),
    INDEX idx_end_date (end_date),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Hospital Modules
CREATE TABLE IF NOT EXISTS hospital_modules (
    hospital_id INT UNSIGNED NOT NULL,
    module_code VARCHAR(50) NOT NULL,
    is_enabled TINYINT(1) DEFAULT 0,
    enabled_at TIMESTAMP NULL,
    enabled_by INT UNSIGNED NULL,
    disabled_at TIMESTAMP NULL,
    disabled_by INT UNSIGNED NULL,
    notes TEXT NULL,
    reason TEXT NULL,
    PRIMARY KEY (hospital_id, module_code),
    FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE,
    INDEX idx_is_enabled (is_enabled)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Platform Audit Logs
CREATE TABLE IF NOT EXISTS platform_audit_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    actor_type ENUM('SUPER_ADMIN', 'SYSTEM') NOT NULL,
    actor_id INT UNSIGNED NULL,
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(50) NOT NULL,
    resource_id INT UNSIGNED NULL,
    old_values JSON NULL,
    new_values JSON NULL,
    ip_address VARCHAR(45) NULL,
    user_agent VARCHAR(500) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_actor (actor_type, actor_id),
    INDEX idx_resource (resource_type, resource_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Platform Activity Summary (for dashboard)
CREATE TABLE IF NOT EXISTS platform_activity_summary (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    summary_date DATE NOT NULL UNIQUE,
    total_hospitals INT DEFAULT 0,
    active_hospitals INT DEFAULT 0,
    total_revenue DECIMAL(12, 2) DEFAULT 0,
    new_subscriptions INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_summary_date (summary_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Patients
CREATE TABLE IF NOT EXISTS patients (
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NULL,
    phone_number VARCHAR(20) UNIQUE NULL,
    password VARCHAR(255) NOT NULL,
    date_of_birth DATE NULL,
    gender ENUM('MALE', 'FEMALE', 'OTHER') NULL,
    address TEXT NULL,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_phone (phone_number),
    CONSTRAINT chk_contact CHECK (email IS NOT NULL OR phone_number IS NOT NULL)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Patient Registration
CREATE TABLE IF NOT EXISTS patient_reg (
    full_name       VARCHAR(100)   NOT NULL,
    phone_number    VARCHAR(15)    NOT NULL,
    email           VARCHAR(100)   UNIQUE NULL,
    password        VARCHAR(255)   NOT NULL,
    address         TEXT           NOT NULL,
    age             INT            NOT NULL,
    height_cm       DECIMAL(5,2)   NOT NULL,
    weight_kg       DECIMAL(5,2)   NOT NULL,
    guardian_name   VARCHAR(100)   NULL,
    guardian_phone  VARCHAR(15)    NULL,
    guardian_address TEXT          NULL,
    created_at      TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_age        CHECK (age > 0),
    CONSTRAINT chk_height_cm  CHECK (height_cm > 0),
    CONSTRAINT chk_weight_kg  CHECK (weight_kg > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Patient Appointments
CREATE TABLE IF NOT EXISTS patient_appointments (
    patient_email    VARCHAR(100)  NOT NULL,
    department       VARCHAR(100)  NOT NULL,
    doctor_name      VARCHAR(100)  NOT NULL,
    appointment_date DATE          NOT NULL,
    time_slot        VARCHAR(20)   NOT NULL,
    visit_type       ENUM('new','followup') DEFAULT 'new',
    reason           TEXT          NOT NULL,
    status           ENUM('pending','confirmed','cancelled') DEFAULT 'pending',
    created_at       TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_patient_email (patient_email),
    INDEX idx_appointment_date (appointment_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
