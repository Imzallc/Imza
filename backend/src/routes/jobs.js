import express from "express";
import multer from "multer";
import {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  applyForJob,
  getAllJobApplications,
  deleteJobApplication,
} from "../controllers/jobController.js";
import { verifyToken, isAdmin } from "../middleware/auth.js";

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    // Only allow PDF, DOC, DOCX
    if (
      file.mimetype === "application/pdf" ||
      file.mimetype === "application/msword" ||
      file.mimetype ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      cb(null, true);
    } else {
      cb(
        new Error(
          "Invalid file type. Only PDF and Word documents are allowed.",
        ),
        false,
      );
    }
  },
});

const router = express.Router();

// Public routes
router.get("/", getAllJobs);
router.get("/applications", verifyToken, isAdmin, getAllJobApplications);
router.get("/:id", getJobById);
router.post("/apply", upload.single("cv"), applyForJob);

// Admin routes (Protected)
router.post("/", verifyToken, isAdmin, createJob);
router.put("/:id", verifyToken, isAdmin, updateJob);
router.delete("/:id", verifyToken, isAdmin, deleteJob);
router.delete("/applications/:id", verifyToken, isAdmin, deleteJobApplication);

export default router;
