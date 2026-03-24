import express from "express";
import {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} from "../controllers/propertyController.js";
import { authenticateToken } from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Public routes
router.get("/", getAllProperties);
router.get("/:id", getPropertyById);

// Multi-field upload: hero image + up to 5 gallery images
const propertyUpload = upload.fields([
  { name: "image", maxCount: 1 },
  { name: "mobile_image", maxCount: 1 },
  { name: "gallery_images", maxCount: 5 },
]);

// Protected routes (admin only)
router.post("/", authenticateToken, propertyUpload, createProperty);
router.put("/:id", authenticateToken, propertyUpload, updateProperty);
router.delete("/:id", authenticateToken, deleteProperty);

export default router;
