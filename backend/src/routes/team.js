import express from "express";
import {
  getAllTeamMembers,
  getTeamMemberById,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from "../controllers/teamController.js";
import { authenticateToken } from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import { teamValidation, validate } from "../utils/validators.js";

const router = express.Router();

// Public routes
router.get("/", getAllTeamMembers);
router.get("/:id", getTeamMemberById);

// Protected routes (admin only)
router.post(
  "/",
  authenticateToken,
  upload.single("image"),
  teamValidation,
  validate,
  createTeamMember,
);

router.put(
  "/:id",
  authenticateToken,
  upload.single("image"),
  teamValidation,
  validate,
  updateTeamMember,
);

router.delete("/:id", authenticateToken, deleteTeamMember);

export default router;
