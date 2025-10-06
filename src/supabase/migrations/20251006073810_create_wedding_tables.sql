/*
  # Wedding Website Database Schema

  1. New Tables
    - `rsvps`
      - `id` (uuid, primary key)
      - `name` (text, required) - Guest name
      - `email` (text) - Guest email
      - `number_of_guests` (integer) - Number of attendees
      - `message` (text) - Optional message from guest
      - `created_at` (timestamptz) - Submission timestamp
    
    - `photo_uploads`
      - `id` (uuid, primary key)
      - `guest_name` (text) - Name of person uploading
      - `image_url` (text, required) - URL to uploaded image
      - `caption` (text) - Optional photo caption
      - `created_at` (timestamptz) - Upload timestamp
    
    - `wedding_program`
      - `id` (uuid, primary key)
      - `time` (text, required) - Event time
      - `activity` (text, required) - Activity name
      - `location` (text) - Location details
      - `description` (text) - Activity description
      - `order_index` (integer, required) - Display order
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Allow public read access to wedding_program and photo_uploads
    - Allow public insert for rsvps and photo_uploads
    - Restrict updates and deletes
*/

-- Create RSVP table
CREATE TABLE IF NOT EXISTS rsvps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text,
  number_of_guests integer DEFAULT 1,
  message text,
  created_at timestamptz DEFAULT now()
);

-- Create photo uploads table
CREATE TABLE IF NOT EXISTS photo_uploads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name text NOT NULL,
  image_url text NOT NULL,
  caption text,
  created_at timestamptz DEFAULT now()
);

-- Create wedding program table
CREATE TABLE IF NOT EXISTS wedding_program (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  time text NOT NULL,
  activity text NOT NULL,
  location text,
  description text,
  order_index integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE photo_uploads ENABLE ROW LEVEL SECURITY;
ALTER TABLE wedding_program ENABLE ROW LEVEL SECURITY;

-- RLS Policies for rsvps
CREATE POLICY "Anyone can insert RSVP"
  ON rsvps FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view RSVPs"
  ON rsvps FOR SELECT
  TO anon
  USING (true);

-- RLS Policies for photo_uploads
CREATE POLICY "Anyone can upload photos"
  ON photo_uploads FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view photos"
  ON photo_uploads FOR SELECT
  TO anon
  USING (true);

-- RLS Policies for wedding_program
CREATE POLICY "Anyone can view wedding program"
  ON wedding_program FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can insert program items"
  ON wedding_program FOR INSERT
  TO anon
  WITH CHECK (true);