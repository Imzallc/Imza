import mysql from "mysql2/promise";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env") });

const checkSchema = async () => {
  let connection;
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "imza_db",
    });

    console.log("Checking columns in team table...");
    const [columns] = await connection.execute("SHOW COLUMNS FROM team");
    columns.forEach((col) => {
      console.log(
        `${col.Field}: ${col.Type} (Null: ${col.Null}, Default: ${col.Default})`,
      );
    });

    console.log("\nChecking recent rows:");
    const [rows] = await connection.execute(
      "SELECT id, name, mobile, description, industry_experience FROM team ORDER BY id DESC LIMIT 5",
    );
    console.table(rows);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    if (connection) await connection.end();
  }
};

checkSchema();
