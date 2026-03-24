import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

/**
 * Script to create `jobs` and `job_applications` tables
 */
const createTables = async () => {
  // Try default XAMPP credentials first as fallback/primary for local
  const configs = [
    {
      host: "localhost",
      user: "root",
      password: "",
      database: "imza_db",
    },
    {
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "imza_db",
    },
  ];

  for (const config of configs) {
    try {
      console.log(`Trying connection to ${config.host} as ${config.user}...`);
      const connection = await mysql.createConnection(config);

      console.log("Connected to MySQL successfully.");

      // Create JOBS table schema
      const jobsTableSQL = `
        CREATE TABLE IF NOT EXISTS jobs (
          id INT AUTO_INCREMENT PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          location VARCHAR(255) NOT NULL,
          workplace_type VARCHAR(50) NOT NULL DEFAULT 'Onsite',
          experience_level VARCHAR(100) NOT NULL,
          description TEXT,
          is_active BOOLEAN DEFAULT TRUE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        );
      `;

      await connection.execute(jobsTableSQL);
      console.log("✅ Jobs table created or already exists.");

      // Create JOB APPLICATIONS table schema
      const applicationsTableSQL = `
        CREATE TABLE IF NOT EXISTS job_applications (
          id INT AUTO_INCREMENT PRIMARY KEY,
          job_id INT NULL,
          full_name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL,
          phone VARCHAR(50) NOT NULL,
          country_code VARCHAR(10) DEFAULT 'AE',
          message TEXT,
          cv_path VARCHAR(255),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE SET NULL
        );
      `;

      await connection.execute(applicationsTableSQL);
      console.log("✅ Job Applications table created or already exists.");

      await connection.end();
      console.log("Database setup completed.");
      process.exit(0);
    } catch (error) {
      console.error(`❌ Failed with ${config.user}:`, error.message);
      // Continue to next config
    }
  }

  console.error("All connection attempts failed.");
  process.exit(1);
};

createTables();
