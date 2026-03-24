-- Run these commands on your live MySQL database to fix the image upload error
-- This changes the image column type from TEXT (64KB) to LONGTEXT (4GB) to support Base64 images

USE imza_db;

-- Fix properties table
ALTER TABLE properties MODIFY COLUMN image LONGTEXT;

-- Fix services table
ALTER TABLE services MODIFY COLUMN image LONGTEXT;

-- Fix team table
ALTER TABLE team MODIFY COLUMN image LONGTEXT;

SELECT 'Image columns updated successfully to LONGTEXT' AS message;
