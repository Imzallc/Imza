import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

async function check() {
  const db = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "imza_db",
  });

  const [rows] = await db.execute("DESCRIBE properties");
  console.log("COLUMNS:");
  rows.forEach((r) => console.log(`- ${r.Field} (${r.Type})`));
  await db.end();
}

check();
