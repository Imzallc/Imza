import express from "express";
import {
  getAllInquiries,
  getInquiryById,
  createInquiry,
  updateInquiryStatus,
  deleteInquiry,
} from "../controllers/inquiryController.js";
import { authenticateToken } from "../middleware/auth.js";
import { inquiryValidation, validate } from "../utils/validators.js";

const router = express.Router();

// Public route (contact form submission)
router.post("/", inquiryValidation, validate, createInquiry);

// Protected routes (admin only)
router.get("/", authenticateToken, getAllInquiries);
router.get("/:id", authenticateToken, getInquiryById);
router.patch("/:id/status", authenticateToken, updateInquiryStatus);
router.delete("/:id", authenticateToken, deleteInquiry);

export default router;
