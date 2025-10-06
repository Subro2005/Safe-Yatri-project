/*
  # Safe Yatri Database Schema

  ## Overview
  Complete database schema for the Safe Yatri road safety platform including user management,
  journey tracking, real-time alerts, and accident zone data.

  ## New Tables

  ### 1. `profiles`
  Extends auth.users with additional user information
  - `id` (uuid, primary key, references auth.users)
  - `full_name` (text)
  - `phone` (text)
  - `emergency_contact_name` (text)
  - `emergency_contact_phone` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. `journeys`
  Tracks all user journeys with route and status information
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `start_location` (text)
  - `end_location` (text)
  - `start_time` (timestamptz)
  - `end_time` (timestamptz)
  - `status` (text: active, completed, cancelled)
  - `total_distance` (numeric)
  - `avg_speed` (numeric)
  - `max_speed` (numeric)
  - `alerts_count` (integer)
  - `created_at` (timestamptz)

  ### 3. `alerts`
  Stores all safety alerts generated during journeys
  - `id` (uuid, primary key)
  - `journey_id` (uuid, references journeys)
  - `user_id` (uuid, references profiles)
  - `alert_type` (text: speed, weather, danger_zone, traffic)
  - `severity` (text: info, warning, danger)
  - `title` (text)
  - `message` (text)
  - `latitude` (numeric)
  - `longitude` (numeric)
  - `speed_at_alert` (numeric)
  - `created_at` (timestamptz)

  ### 4. `accident_zones`
  Database of known accident-prone areas
  - `id` (uuid, primary key)
  - `location_name` (text)
  - `latitude` (numeric)
  - `longitude` (numeric)
  - `accident_count` (integer)
  - `severity_rating` (integer: 1-10)
  - `common_causes` (text[])
  - `time_of_day_risk` (text)
  - `active` (boolean)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 5. `weather_alerts`
  Real-time weather hazard information
  - `id` (uuid, primary key)
  - `location_name` (text)
  - `latitude` (numeric)
  - `longitude` (numeric)
  - `weather_type` (text: fog, rain, storm, etc)
  - `severity` (text: low, medium, high)
  - `description` (text)
  - `active` (boolean)
  - `expires_at` (timestamptz)
  - `created_at` (timestamptz)

  ## Security
  - RLS enabled on all tables
  - Users can only access their own data
  - Public read access for accident_zones and weather_alerts
  - Authenticated users can insert their own journeys and alerts
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  phone text,
  emergency_contact_name text,
  emergency_contact_phone text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create journeys table
CREATE TABLE IF NOT EXISTS journeys (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  start_location text NOT NULL,
  end_location text NOT NULL,
  start_time timestamptz DEFAULT now(),
  end_time timestamptz,
  status text DEFAULT 'active' CHECK (status IN ('active', 'completed', 'cancelled')),
  total_distance numeric DEFAULT 0,
  avg_speed numeric DEFAULT 0,
  max_speed numeric DEFAULT 0,
  alerts_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE journeys ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own journeys"
  ON journeys FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own journeys"
  ON journeys FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own journeys"
  ON journeys FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create alerts table
CREATE TABLE IF NOT EXISTS alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  journey_id uuid REFERENCES journeys(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  alert_type text NOT NULL CHECK (alert_type IN ('speed', 'weather', 'danger_zone', 'traffic')),
  severity text NOT NULL CHECK (severity IN ('info', 'warning', 'danger')),
  title text NOT NULL,
  message text NOT NULL,
  latitude numeric,
  longitude numeric,
  speed_at_alert numeric,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own alerts"
  ON alerts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own alerts"
  ON alerts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create accident_zones table
CREATE TABLE IF NOT EXISTS accident_zones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  location_name text NOT NULL,
  latitude numeric NOT NULL,
  longitude numeric NOT NULL,
  accident_count integer DEFAULT 0,
  severity_rating integer DEFAULT 5 CHECK (severity_rating BETWEEN 1 AND 10),
  common_causes text[] DEFAULT '{}',
  time_of_day_risk text,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE accident_zones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active accident zones"
  ON accident_zones FOR SELECT
  TO authenticated
  USING (active = true);

CREATE POLICY "Authenticated users can insert accident zones"
  ON accident_zones FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create weather_alerts table
CREATE TABLE IF NOT EXISTS weather_alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  location_name text NOT NULL,
  latitude numeric NOT NULL,
  longitude numeric NOT NULL,
  weather_type text NOT NULL CHECK (weather_type IN ('fog', 'rain', 'storm', 'snow', 'hail', 'wind')),
  severity text NOT NULL CHECK (severity IN ('low', 'medium', 'high')),
  description text NOT NULL,
  active boolean DEFAULT true,
  expires_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE weather_alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active weather alerts"
  ON weather_alerts FOR SELECT
  TO authenticated
  USING (active = true AND (expires_at IS NULL OR expires_at > now()));

CREATE POLICY "Authenticated users can insert weather alerts"
  ON weather_alerts FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_journeys_user_id ON journeys(user_id);
CREATE INDEX IF NOT EXISTS idx_journeys_status ON journeys(status);
CREATE INDEX IF NOT EXISTS idx_alerts_journey_id ON alerts(journey_id);
CREATE INDEX IF NOT EXISTS idx_alerts_user_id ON alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_accident_zones_active ON accident_zones(active);
CREATE INDEX IF NOT EXISTS idx_weather_alerts_active ON weather_alerts(active);

-- Insert sample accident zones data
INSERT INTO accident_zones (location_name, latitude, longitude, accident_count, severity_rating, common_causes, time_of_day_risk)
VALUES
  ('Delhi-Agra Highway KM 45', 28.4595, 77.0266, 142, 8, ARRAY['overspeeding', 'fog', 'overtaking'], 'Night (10 PM - 6 AM)'),
  ('Mumbai-Pune Expressway KM 78', 18.9654, 73.6055, 98, 7, ARRAY['overspeeding', 'rain', 'vehicle_failure'], 'Monsoon Season'),
  ('Bangalore Outer Ring Road Junction', 12.9352, 77.6245, 76, 6, ARRAY['traffic_congestion', 'signal_jumping', 'two_wheeler'], 'Peak Hours'),
  ('Chennai ECR Stretch', 12.8923, 80.2267, 65, 7, ARRAY['overspeeding', 'sand_on_road', 'fog'], 'Early Morning'),
  ('Kolkata EM Bypass', 22.5188, 88.3967, 54, 5, ARRAY['traffic_congestion', 'pedestrian', 'potholes'], 'All Day')
ON CONFLICT DO NOTHING;

-- Insert sample weather alerts
INSERT INTO weather_alerts (location_name, latitude, longitude, weather_type, severity, description, expires_at)
VALUES
  ('Delhi-Agra Highway', 28.4595, 77.0266, 'fog', 'high', 'Dense fog reducing visibility to less than 50 meters', now() + interval '6 hours'),
  ('Mumbai-Pune Expressway', 18.9654, 73.6055, 'rain', 'medium', 'Heavy rainfall causing wet road conditions', now() + interval '4 hours'),
  ('Bangalore ORR', 12.9352, 77.6245, 'wind', 'low', 'Strong winds, be cautious of loose objects', now() + interval '3 hours')
ON CONFLICT DO NOTHING;
