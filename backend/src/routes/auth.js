import express from "express";
import { login, verifyToken, logout } from "../controllers/authController.js";
import { authenticateToken } from "../middleware/auth.js";
import { loginValidation, validate } from "../utils/validators.js";

const router = express.Router();

// Public routes
router.post("/login", loginValidation, validate, login);

// Protected routes
router.get("/verify", authenticateToken, verifyToken);
router.post("/logout", authenticateToken, logout);

export default router;
