-- Add must_change_password column to patients and therapists
ALTER TABLE patients ADD COLUMN IF NOT EXISTS must_change_password boolean DEFAULT true;
ALTER TABLE therapists ADD COLUMN IF NOT EXISTS must_change_password boolean DEFAULT true;