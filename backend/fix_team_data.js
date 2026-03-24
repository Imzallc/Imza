import mysql from "mysql2/promise";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env") });

const fixData = async () => {
  let connection;
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "imza_db",
    });

    console.log("Updating record id=1...");
    // Only update if it is empty to avoid overwriting user attempts if they worked
    // But user says "getting nothing", so it IS likely empty.

    // Check if empty first
    const [rows] = await connection.execute(
      "SELECT industry_experience FROM team WHERE id = 1",
    );
    if (rows.length > 0 && !rows[0].industry_experience) {
      await connection.execute(
        "UPDATE team SET industry_experience = '10+' WHERE id = 1",
      );
      console.log('Updated id=1 with "10+".');
    } else {
      console.log(
        "Record id=1 not found or already has data:",
        rows[0]?.industry_experience,
      );
    }
  } catch (error) {
    console.error("Error:", error);
  } finally {
    if (connection) await connection.end();
  }
};

fixData();
