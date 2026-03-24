import express from "express";
import {
  getAllGalleryImages,
  getGalleryImageById,
  addGalleryImage,
  deleteGalleryImage,
} from "../controllers/galleryController.js";
import { authenticateToken } from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Public routes
router.get("/", getAllGalleryImages);
router.get("/:id", getGalleryImageById);

// Protected routes (admin only)
router.post(
  "/",
  authenticateToken,
  upload.array("images", 10),
  addGalleryImage,
);

router.delete("/:id", authenticateToken, deleteGalleryImage);

export default router;
