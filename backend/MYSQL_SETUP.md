# MySQL Migration Setup Guide

This guide will help you set up the MySQL database for the Imza backend.

## Prerequisites

- MySQL Server installed and running
- MySQL credentials:
  - Host: `localhost`
  - User: `imza_user`
  - Password: `StrongPassword@123`
  - Database: `imza_db`

## Step 1: Create MySQL User and Database

Open MySQL command line or a MySQL client and run:

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS imza_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user (if not exists)
CREATE USER IF NOT EXISTS 'imza_user'@'localhost' IDENTIFIED BY 'StrongPassword@123';

-- Grant privileges
GRANT ALL PRIVILEGES ON imza_db.* TO 'imza_user'@'localhost';
FLUSH PRIVILEGES;
```

## Step 2: Initialize Database Schema

From the `backend` directory, run the SQL initialization script:

### Option A: Using MySQL Command Line

```bash
mysql -u imza_user -p imza_db < init-db.sql
```

When prompted, enter password: `StrongPassword@123`

### Option B: Using MySQL Workbench or phpMyAdmin

1. Open your MySQL client
2. Connect to the database
3. Open the `init-db.sql` file
4. Execute the script

## Step 3: Create Admin User

Run the setup script to create your first admin user:

```bash
npm run setup-admin
```

You'll be prompted to enter:

- Admin email
- Admin password

## Step 4: Verify Installation

1. Check that all tables were created:

```sql
USE imza_db;
SHOW TABLES;
```

You should see:

- admins
- properties
- services
- team
- inquiries

2. Verify admin user was created:

```sql
SELECT id, email, role FROM admins;
```

## Step 5: Start the Backend Server

```bash
npm run dev
```

The server should start successfully and connect to MySQL.

## Troubleshooting

### Connection Error

If you get a connection error:

1. Verify MySQL is running
2. Check credentials in `.env` file
3. Ensure the user has proper permissions

### Table Creation Error

If tables aren't created:

1. Check that the database exists
2. Verify user has CREATE privileges
3. Review the `init-db.sql` file for syntax errors

### Admin Setup Error

If admin creation fails:

1. Ensure the `admins` table exists
2. Check database connection
3. Verify bcryptjs is installed

## Migration Complete! 🎉

Your backend is now using MySQL instead of Firebase. All data will be stored locally in the MySQL database, and images will be saved in the `backend/uploads/` directory.
