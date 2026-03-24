import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

async function migrate() {
  const db = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "imza_db",
  });

  try {
    console.log("Adding is_verified column...");
    await db.execute(
      "ALTER TABLE properties ADD COLUMN IF NOT EXISTS is_verified BOOLEAN DEFAULT FALSE",
    );
    console.log("✅ Column is_verified added successfully!");
  } catch (err) {
    console.error("❌ Migration failed:", err.message);
  } finally {
    await db.end();
    process.exit(0);
  }
}

migrate();
