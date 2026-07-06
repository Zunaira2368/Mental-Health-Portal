-- Additional tables/features needed based on current frontend requirements
-- that may not be in the MySQL database

-- Add must_change_password column if not exists
ALTER TABLE patient ADD COLUMN IF NOT EXISTS must_change_password TINYINT(1) DEFAULT 1;
ALTER TABLE therapist ADD COLUMN IF NOT EXISTS must_change_password TINYINT(1) DEFAULT 1;

-- Add therapist_id to patient if not exists (foreign key)
-- If your patient table already has therapist_id, this will be skipped
-- ALTER TABLE patient ADD COLUMN IF NOT EXISTS therapist_id INT UNSIGNED;
-- ALTER TABLE patient ADD CONSTRAINT fk_patient_therapist FOREIGN KEY (therapist_id) REFERENCES therapist(id) ON DELETE SET NULL;

-- Ensure sessions table has required columns
-- ALTER TABLE sessions ADD COLUMN IF NOT EXISTS rating INT CHECK (rating >= 1 AND rating <= 10);
-- ALTER TABLE sessions ADD COLUMN IF NOT EXISTS notes TEXT;

-- Add daily_wellbeing table if not exists (maps to mood_tracker in your DB)
-- If mood_tracker doesn't have this structure, we create daily_wellbeing
CREATE TABLE IF NOT EXISTS daily_wellbeing (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    patient_id INT UNSIGNED NOT NULL,
    mood_level INT NOT NULL CHECK (mood_level >= 1 AND mood_level <= 10),
    stress_level INT NOT NULL CHECK (stress_level >= 1 AND stress_level <= 10),
    notes TEXT,
    recorded_date DATE NOT NULL DEFAULT (CURRENT_DATE),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_patient_date (patient_id, recorded_date),
    FOREIGN KEY (patient_id) REFERENCES patient(id) ON DELETE CASCADE
);

-- Add profile_image columns if not exist
ALTER TABLE therapist ADD COLUMN IF NOT EXISTS profile_image VARCHAR(500) NULL;
ALTER TABLE patient ADD COLUMN IF NOT EXISTS profile_image VARCHAR(500) NULL;

-- Add created_at timestamps if not exist
ALTER TABLE admin ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE therapist ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE patient ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
