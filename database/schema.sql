-- ============================================================
-- SPA LUXURY MANAGER - Database Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS spa_luxury CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE spa_luxury;

-- ============================================================
-- USERS
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id                  INT AUTO_INCREMENT PRIMARY KEY,
  firstName           VARCHAR(50)  NOT NULL,
  lastName            VARCHAR(50)  NOT NULL,
  email               VARCHAR(100) UNIQUE NOT NULL,
  password            VARCHAR(255) NOT NULL,
  phone               VARCHAR(20),
  role                ENUM('client','admin') DEFAULT 'client',
  avatar              VARCHAR(255),
  isActive            BOOLEAN DEFAULT TRUE,
  isVerified          BOOLEAN DEFAULT FALSE,
  verificationToken   VARCHAR(255),
  verificationExpires DATETIME,
  resetToken          VARCHAR(255),
  resetTokenExpires   DATETIME,
  createdAt           TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt           TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================================
-- CATEGORIES
-- ============================================================
CREATE TABLE IF NOT EXISTS categories (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  description TEXT,
  icon        VARCHAR(50),
  type        ENUM('service','product') DEFAULT 'service',
  createdAt   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- SERVICES
-- ============================================================
CREATE TABLE IF NOT EXISTS services (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  categoryId  INT,
  name        VARCHAR(100) NOT NULL,
  description TEXT,
  duration    INT NOT NULL COMMENT 'Duration in minutes',
  price       DECIMAL(10,2) NOT NULL,
  image       VARCHAR(255),
  emoji       VARCHAR(10),
  isActive    BOOLEAN DEFAULT TRUE,
  createdAt   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (categoryId) REFERENCES categories(id) ON DELETE SET NULL
);

-- ============================================================
-- EMPLOYEES
-- ============================================================
CREATE TABLE IF NOT EXISTS employees (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  firstName   VARCHAR(50)  NOT NULL,
  lastName    VARCHAR(50)  NOT NULL,
  email       VARCHAR(100) UNIQUE NOT NULL,
  phone       VARCHAR(20),
  specialty   VARCHAR(100),
  photo       VARCHAR(255),
  bio         TEXT,
  isActive    BOOLEAN DEFAULT TRUE,
  createdAt   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================================
-- EMPLOYEE <-> SERVICE mapping
-- ============================================================
CREATE TABLE IF NOT EXISTS employee_services (
  employeeId  INT NOT NULL,
  serviceId   INT NOT NULL,
  PRIMARY KEY (employeeId, serviceId),
  FOREIGN KEY (employeeId) REFERENCES employees(id) ON DELETE CASCADE,
  FOREIGN KEY (serviceId)  REFERENCES services(id)  ON DELETE CASCADE
);

-- ============================================================
-- EMPLOYEE AVAILABILITY
-- ============================================================
CREATE TABLE IF NOT EXISTS employee_availability (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  employeeId  INT  NOT NULL,
  dayOfWeek   TINYINT NOT NULL COMMENT '0=Sun 1=Mon … 6=Sat',
  startTime   TIME NOT NULL,
  endTime     TIME NOT NULL,
  FOREIGN KEY (employeeId) REFERENCES employees(id) ON DELETE CASCADE
);

-- ============================================================
-- RESERVATIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS reservations (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  userId      INT NOT NULL,
  serviceId   INT NOT NULL,
  employeeId  INT,
  date        DATE NOT NULL,
  startTime   TIME NOT NULL,
  endTime     TIME NOT NULL,
  status      ENUM('pending','confirmed','completed','cancelled') DEFAULT 'pending',
  notes       TEXT,
  totalPrice  DECIMAL(10,2),
  createdAt   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId)     REFERENCES users(id)     ON DELETE CASCADE,
  FOREIGN KEY (serviceId)  REFERENCES services(id)  ON DELETE CASCADE,
  FOREIGN KEY (employeeId) REFERENCES employees(id) ON DELETE SET NULL
);

-- ============================================================
-- PRODUCTS
-- ============================================================
CREATE TABLE IF NOT EXISTS products (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  categoryId  INT,
  name        VARCHAR(100) NOT NULL,
  description TEXT,
  price       DECIMAL(10,2) NOT NULL,
  stock       INT DEFAULT 0,
  image       VARCHAR(255),
  isActive    BOOLEAN DEFAULT TRUE,
  createdAt   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (categoryId) REFERENCES categories(id) ON DELETE SET NULL
);

-- ============================================================
-- PAYMENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS payments (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  reservationId INT,
  userId        INT NOT NULL,
  amount        DECIMAL(10,2) NOT NULL,
  status        ENUM('pending','completed','refunded','failed') DEFAULT 'pending',
  method        ENUM('cash','card','transfer') DEFAULT 'cash',
  transactionId VARCHAR(100),
  createdAt     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (reservationId) REFERENCES reservations(id) ON DELETE SET NULL,
  FOREIGN KEY (userId)        REFERENCES users(id)        ON DELETE CASCADE
);

-- ============================================================
-- REVIEWS
-- ============================================================
CREATE TABLE IF NOT EXISTS reviews (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  userId        INT NOT NULL,
  serviceId     INT NOT NULL,
  reservationId INT,
  rating        TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment       TEXT,
  isPublished   BOOLEAN DEFAULT TRUE,
  createdAt     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId)        REFERENCES users(id)        ON DELETE CASCADE,
  FOREIGN KEY (serviceId)     REFERENCES services(id)     ON DELETE CASCADE,
  FOREIGN KEY (reservationId) REFERENCES reservations(id) ON DELETE SET NULL
);
