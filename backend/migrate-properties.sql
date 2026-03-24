-- Migration: Add new columns to properties table for dynamic project details
-- Run this script in your MySQL database

USE imza_db;

ALTER TABLE properties
  ADD COLUMN IF NOT EXISTS description         LONGTEXT          DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS starting_price      VARCHAR(100)      DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS handover_date       VARCHAR(50)       DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS total_area          VARCHAR(100)      DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS property_type       VARCHAR(100)      DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS location_name       VARCHAR(255)      DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS map_lat             DECIMAL(10,7)     DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS map_lng             DECIMAL(10,7)     DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS gallery_images      JSON              DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS key_highlights      JSON              DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS brochure_url        VARCHAR(500)      DEFAULT NULL;

SELECT 'Migration completed successfully!' AS message;
