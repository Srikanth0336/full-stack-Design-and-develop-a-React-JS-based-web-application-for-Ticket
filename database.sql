CREATE DATABASE IF NOT EXISTS ticket_booking;
USE ticket_booking;

CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    department VARCHAR(255) NOT NULL,
    event_date DATETIME NOT NULL,
    venue VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    total_tickets INT NOT NULL,
    available_tickets INT NOT NULL
);

CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT,
    user_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    user_department VARCHAR(255) NOT NULL,
    ticket_count INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(id)
);

-- Insert Dummy Data
INSERT INTO events (name, department, event_date, venue, price, total_tickets, available_tickets)
VALUES 
('Tech Infinity 2024', 'Computer Science', '2024-05-20 10:00:00', 'Main Auditorium', 500.00, 200, 200),
('Art & Soul', 'Fine Arts', '2024-05-22 14:00:00', 'Open Theater', 150.00, 100, 100),
('Business Buzz', 'Management', '2024-05-25 09:30:00', 'Conference Hall B', 300.00, 150, 150);
