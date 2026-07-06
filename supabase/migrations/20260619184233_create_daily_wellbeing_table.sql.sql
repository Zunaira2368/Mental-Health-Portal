-- Daily Well-being Tracker table
CREATE TABLE IF NOT EXISTS daily_wellbeing (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
  mood_level integer NOT NULL CHECK (mood_level >= 1 AND mood_level <= 10),
  stress_level integer NOT NULL CHECK (stress_level >= 1 AND stress_level <= 10),
  notes text,
  recorded_date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(patient_id, recorded_date)
);

ALTER TABLE daily_wellbeing ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_daily_wellbeing" ON daily_wellbeing;
CREATE POLICY "anon_select_daily_wellbeing" ON daily_wellbeing FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_daily_wellbeing" ON daily_wellbeing;
CREATE POLICY "anon_insert_daily_wellbeing" ON daily_wellbeing FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_daily_wellbeing" ON daily_wellbeing;
CREATE POLICY "anon_update_daily_wellbeing" ON daily_wellbeing FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_daily_wellbeing" ON daily_wellbeing;
CREATE POLICY "anon_delete_daily_wellbeing" ON daily_wellbeing FOR DELETE TO anon, authenticated USING (true);

-- Create index for faster queries by patient and date
CREATE INDEX IF NOT EXISTS idx_daily_wellbeing_patient_date ON daily_wellbeing(patient_id, recorded_date DESC);