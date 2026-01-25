-- Doctors
INSERT INTO doctors (name, specialty) VALUES
('Dr. Sarah Ali', 'Dermatology'),
('Dr. Jad Khoury', 'Cardiology'),
('Dr. Nour Haddad', 'Dentistry');

-- Patients
INSERT INTO patients (name, phone, email) VALUES
('Maya Saad', '70123456', 'maya@example.com'),
('Karim Daher', '71111222', 'karim@example.com'),
('Rami Salameh', '76123456', 'rami@example.com'),
('Lina Farah', '78123456', 'lina@example.com'),
('Omar Nasser', '79123456', 'omar@example.com');

-- Appointments
INSERT INTO appointments
(doctor_id, patient_id, start_time, end_time, status, reason)
VALUES
(1, 1, '2026-01-26 09:00:00', '2026-01-26 09:30:00', 'BOOKED', 'Checkup'),
(1, 2, '2026-01-26 09:30:00', '2026-01-26 10:00:00', 'BOOKED', 'Follow-up'),
(2, 3, '2026-01-26 10:00:00', '2026-01-26 10:30:00', 'CANCELLED', 'Cancelled'),
(3, 4, '2026-01-27 11:00:00', '2026-01-27 11:30:00', 'BOOKED', 'Consultation'),
(3, 5, '2026-01-27 11:30:00', '2026-01-27 12:00:00', 'BOOKED', 'Cleaning');
