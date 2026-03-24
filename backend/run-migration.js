import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const db = await mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "imza_db",
});

console.log("✅ Connected to database:", process.env.DB_NAME);

const columns = [
  "ADD COLUMN IF NOT EXISTS description         LONGTEXT          DEFAULT NULL",
  "ADD COLUMN IF NOT EXISTS starting_price      VARCHAR(100)      DEFAULT NULL",
  "ADD COLUMN IF NOT EXISTS handover_date       VARCHAR(50)       DEFAULT NULL",
  "ADD COLUMN IF NOT EXISTS total_area          VARCHAR(100)      DEFAULT NULL",
  "ADD COLUMN IF NOT EXISTS property_type       VARCHAR(100)      DEFAULT NULL",
  "ADD COLUMN IF NOT EXISTS location_name       VARCHAR(255)      DEFAULT NULL",
  "ADD COLUMN IF NOT EXISTS map_lat             DECIMAL(10,7)     DEFAULT NULL",
  "ADD COLUMN IF NOT EXISTS map_lng             DECIMAL(10,7)     DEFAULT NULL",
  "ADD COLUMN IF NOT EXISTS gallery_images      JSON              DEFAULT NULL",
  "ADD COLUMN IF NOT EXISTS key_highlights      JSON              DEFAULT NULL",
  "ADD COLUMN IF NOT EXISTS brochure_url        VARCHAR(500)      DEFAULT NULL",
];

try {
  const sql = `ALTER TABLE properties ${columns.join(",\n  ")}`;
  await db.execute(sql);
  console.log(
    "✅ Migration completed! All new columns added to 'properties' table.",
  );
} catch (err) {
  if (err.code === "ER_DUP_FIELDNAME") {
    console.log(
      "ℹ️  Some columns already exist — that is fine, migration skipped.",
    );
  } else {
    console.error("❌ Migration failed:", err.message);
  }
} finally {
  await db.end();
  process.exit(0);
}
