
CREATE DATABASE IF NOT EXISTS student_records;

USE student_records;

CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    course VARCHAR(50) NOT NULL,
    year_level TINYINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


USE student_records;

INSERT INTO students (name, course, year_level) VALUES
('Juan Dela Cruz', 'BS Information Technology', 1),
('Maria Santos', 'BS Computer Science', 2),
('Pedro Reyes', 'BS Information Technology', 3),
('Ana Garcia', 'BS Computer Science', 1),
('Mark Lopez', 'BS Information Technology', 4);