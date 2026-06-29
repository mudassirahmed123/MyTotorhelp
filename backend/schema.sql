-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS mytutorhelp_db;

-- Use the database
USE mytutorhelp_db;

-- Create the demo_requests table for storing contact form submissions
CREATE TABLE IF NOT EXISTS demo_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  subject VARCHAR(100) NOT NULL,
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Note: If you already had 'demo_requests' table and get "Unknown column 'subject'", run this query in phpMyAdmin SQL tab:
-- ALTER TABLE demo_requests ADD COLUMN subject VARCHAR(100) NOT NULL AFTER phone;

