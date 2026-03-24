import express from "express";
import {
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} from "../controllers/serviceController.js";
import { authenticateToken } from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import { serviceValidation, validate } from "../utils/validators.js";

const router = express.Router();

// Public routes
router.get("/", getAllServices);
router.get("/:id", getServiceById);

// Protected routes (admin only)
router.post(
  "/",
  authenticateToken,
  upload.single("image"),
  serviceValidation,
  validate,
  createService,
);

router.put(
  "/:id",
  authenticateToken,
  upload.single("image"),
  serviceValidation,
  validate,
  updateService,
);

router.delete("/:id", authenticateToken, deleteService);

export default router;
