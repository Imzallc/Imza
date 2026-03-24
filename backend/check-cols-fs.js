import mysql from "mysql2/promise";
import dotenv from "dotenv";
import fs from "fs";
dotenv.config();

async function check() {
  const db = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "imza_db",
  });

  const [rows] = await db.execute("DESCRIBE properties");
  const cols = rows.map((r) => r.Field).join(", ");
  fs.writeFileSync("cols.txt", cols);
  console.log("Written to cols.txt");
  await db.end();
}
check();
