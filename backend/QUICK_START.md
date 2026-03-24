# Quick Start - MySQL Backend

## ⚡ Quick Setup (3 Steps)

### 1️⃣ Create MySQL Database

```bash
# Login to MySQL
mysql -u root -p

# Run these commands
CREATE DATABASE IF NOT EXISTS imza_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'imza_user'@'localhost' IDENTIFIED BY 'StrongPassword@123';
GRANT ALL PRIVILEGES ON imza_db.* TO 'imza_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 2️⃣ Initialize Database Schema

```bash
cd backend
mysql -u imza_user -pStrongPassword@123 imza_db < init-db.sql
```

### 3️⃣ Create Admin User

```bash
npm run setup-admin
```

Enter your admin email and password when prompted.

## 🚀 Start Development Server

```bash
cd backend
npm run dev
```

Expected output:

```
✅ MySQL Database connected successfully
🚀 Server is running on port 5000
```

## 📝 What Changed?

- ❌ **Removed**: Firebase (Firestore + Storage)
- ✅ **Added**: MySQL database + Local file storage
- 📁 **Images**: Now saved in `backend/uploads/` directory
- 🔗 **Image URLs**: `http://localhost:5000/uploads/{folder}/{filename}`

## 🧪 Test the API

### Health Check

```bash
curl http://localhost:5000/health
```

### Login (after creating admin)

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"your@email.com","password":"yourpassword"}'
```

## 📚 Full Documentation

- [MYSQL_SETUP.md](file:///E:/My%20Data/P-Projects/Imza/imza/backend/MYSQL_SETUP.md) - Detailed setup guide
- [init-db.sql](file:///E:/My%20Data/P-Projects/Imza/imza/backend/init-db.sql) - Database schema

## ⚠️ Important Notes

1. **MySQL must be running** before starting the backend
2. **Database credentials** are in `.env` file
3. **Images are local** - not in cloud storage anymore
4. **Backup your data** - Use MySQL backup tools

## 🆘 Troubleshooting

**Can't connect to MySQL?**

- Check MySQL is running: `mysql -u root -p`
- Verify credentials in `.env` file

**Tables not created?**

- Run: `mysql -u imza_user -pStrongPassword@123 imza_db < init-db.sql`

**Admin login fails?**

- Run: `npm run setup-admin` again
- Check admin exists: `SELECT * FROM admins;` in MySQL

## ✅ Migration Complete!

Your backend is now using MySQL. All Firebase code has been removed.
