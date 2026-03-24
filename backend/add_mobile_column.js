import mysql from "mysql2/promise";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env") });

const updateSchema = async () => {
  let connection;
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "imza_db",
    });

    console.log("Checking for mobile column...");
    const [columns] = await connection.execute(
      "SHOW COLUMNS FROM team LIKE 'mobile'",
    );

    if (columns.length === 0) {
      console.log("Adding mobile column...");
      await connection.execute(
        "ALTER TABLE team ADD COLUMN mobile VARCHAR(20)",
      );
      console.log("Mobile column added successfully.");
    } else {
      console.log("Mobile column already exists.");
    }
  } catch (error) {
    console.error("Error:", error);
  } finally {
    if (connection) await connection.end();
  }
};

updateSchema();
