import bcrypt from "bcryptjs";
import mysql from "mysql2/promise";
import dotenv from "dotenv";
import readline from "readline";

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (query) =>
  new Promise((resolve) => rl.question(query, resolve));

async function setupAdmin() {
  let connection;

  try {
    console.log("🔧 Setting up admin user...\n");

    // Create database connection
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "imza_db",
    });

    console.log("✅ Connected to MySQL database\n");

    // Get admin details
    const email = await question("Enter admin email: ");
    const password = await question("Enter admin password: ");

    if (!email || !password) {
      console.error("❌ Email and password are required");
      process.exit(1);
    }

    // Check if admin already exists
    const [existing] = await connection.query(
      "SELECT * FROM admins WHERE email = ?",
      [email],
    );

    if (existing.length > 0) {
      console.log("\n⚠️  Admin with this email already exists!");
      const overwrite = await question(
        "Do you want to update the password? (yes/no): ",
      );

      if (
        overwrite.toLowerCase() === "yes" ||
        overwrite.toLowerCase() === "y"
      ) {
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Update admin
        await connection.query(
          "UPDATE admins SET password = ? WHERE email = ?",
          [hashedPassword, email],
        );

        console.log("\n✅ Admin password updated successfully!");
      } else {
        console.log("\n❌ Setup cancelled");
      }
    } else {
      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert admin
      await connection.query(
        "INSERT INTO admins (email, password, role) VALUES (?, ?, ?)",
        [email, hashedPassword, "admin"],
      );

      console.log("\n✅ Admin user created successfully!");
    }

    console.log("\nAdmin Details:");
    console.log("Email:", email);
    console.log("Role: admin");
  } catch (error) {
    console.error("\n❌ Error setting up admin:", error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
    rl.close();
  }
}

setupAdmin();
