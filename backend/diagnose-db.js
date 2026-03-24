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
  const fields = rows.map((r) => r.Field);
  console.log("FIELDS FOUND:", fields.length);
  fs.writeFileSync("found_fields.txt", fields.join("\n"));

  const expected = [
    "id",
    "title",
    "types",
    "address",
    "price",
    "image",
    "description",
    "starting_price",
    "handover_date",
    "total_area",
    "property_type",
    "location_name",
    "map_lat",
    "map_lng",
    "gallery_images",
    "key_highlights",
    "brochure_url",
    "is_verified",
  ];
  const missing = expected.filter((f) => !fields.includes(f));

  if (missing.length > 0) {
    console.log("MISSING FIELDS:", missing.join(", "));
  } else {
    console.log("ALL FIELDS OK");
  }

  await db.end();
}
check();
