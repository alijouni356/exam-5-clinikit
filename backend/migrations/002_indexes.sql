CREATE INDEX idx_appt_doctor_status_start_end
ON appointments (doctor_id, status, start_time, end_time);

CREATE INDEX idx_appt_doctor_start
ON appointments (doctor_id, start_time);

CREATE INDEX idx_appt_patient
ON appointments (patient_id);
