
/*
# Mental Health Counseling Portal Schema

1. New Tables
- `center_admins` - Admin accounts managing the portal
- `therapists` - Therapist profiles and credentials
- `patients` - Patient records linked to therapists
- `sessions` - Therapy session records with ratings and notes

2. Security
- RLS enabled on all tables
- Anon + authenticated access for this portal (credentials managed in-app)

3. Notes
- Passwords stored as plain text for demo (in production use hashing)
- Profile images stored as URLs (base64 for demo)
- Sessions table tracks mental health progress over time
*/

-- Center Admins
CREATE TABLE IF NOT EXISTS center_admins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE center_admins ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_admins" ON center_admins;
CREATE POLICY "anon_select_admins" ON center_admins FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_admins" ON center_admins;
CREATE POLICY "anon_insert_admins" ON center_admins FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_admins" ON center_admins;
CREATE POLICY "anon_update_admins" ON center_admins FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_admins" ON center_admins;
CREATE POLICY "anon_delete_admins" ON center_admins FOR DELETE TO anon, authenticated USING (true);

-- Therapists
CREATE TABLE IF NOT EXISTS therapists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  age integer,
  contact_number text,
  gender text CHECK (gender IN ('Male', 'Female', 'Other')),
  qualification text,
  profile_image text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE therapists ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_therapists" ON therapists;
CREATE POLICY "anon_select_therapists" ON therapists FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_therapists" ON therapists;
CREATE POLICY "anon_insert_therapists" ON therapists FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_therapists" ON therapists;
CREATE POLICY "anon_update_therapists" ON therapists FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_therapists" ON therapists;
CREATE POLICY "anon_delete_therapists" ON therapists FOR DELETE TO anon, authenticated USING (true);

-- Patients
CREATE TABLE IF NOT EXISTS patients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  age integer,
  contact_number text,
  gender text CHECK (gender IN ('Male', 'Female', 'Other')),
  therapist_id uuid REFERENCES therapists(id) ON DELETE SET NULL,
  appointment_time timestamptz,
  profile_image text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE patients ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_patients" ON patients;
CREATE POLICY "anon_select_patients" ON patients FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_patients" ON patients;
CREATE POLICY "anon_insert_patients" ON patients FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_patients" ON patients;
CREATE POLICY "anon_update_patients" ON patients FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_patients" ON patients;
CREATE POLICY "anon_delete_patients" ON patients FOR DELETE TO anon, authenticated USING (true);

-- Sessions
CREATE TABLE IF NOT EXISTS sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
  therapist_id uuid NOT NULL REFERENCES therapists(id) ON DELETE CASCADE,
  rating integer CHECK (rating >= 1 AND rating <= 10),
  notes text,
  session_date timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_sessions" ON sessions;
CREATE POLICY "anon_select_sessions" ON sessions FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_sessions" ON sessions;
CREATE POLICY "anon_insert_sessions" ON sessions FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_sessions" ON sessions;
CREATE POLICY "anon_update_sessions" ON sessions FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_sessions" ON sessions;
CREATE POLICY "anon_delete_sessions" ON sessions FOR DELETE TO anon, authenticated USING (true);

-- Insert default admin
INSERT INTO center_admins (name, email, password)
VALUES ('Center Admin', 'admin@mindcare.com', 'Admin@123')
ON CONFLICT (email) DO NOTHING;
