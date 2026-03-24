import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/db.js";

// Login controller
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Get admin from MySQL
    const [rows] = await db.query("SELECT * FROM admins WHERE email = ?", [
      email,
    ]);

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const admin = rows[0];

    // Verify password
    const isValidPassword = await bcrypt.compare(password, admin.password);

    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: admin.id,
        email: admin.email,
        role: admin.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    // Return user data without password
    const { password: _, ...userData } = admin;

    res.json({
      success: true,
      token,
      user: userData,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during login",
    });
  }
};

// Verify token controller
export const verifyToken = async (req, res) => {
  try {
    // req.user is set by authenticateToken middleware
    const userId = req.user.id;

    // Get admin from MySQL
    const [rows] = await db.query("SELECT * FROM admins WHERE id = ?", [
      userId,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const admin = rows[0];
    const { password: _, ...userData } = admin;

    res.json({
      success: true,
      user: userData,
    });
  } catch (error) {
    console.error("Verify token error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during token verification",
    });
  }
};

// Logout controller (client-side token removal)
export const logout = (req, res) => {
  res.json({
    success: true,
    message: "Logged out successfully",
  });
};
