import db from "../config/db.js";
import { uploadFile, deleteFile } from "../utils/fileUpload.js";

// Get all jobs (includes filtering for active status if public request)
// Get all jobs (includes filtering for active status if public request)
export const getAllJobApplications = async (req, res) => {
  try {
    const query = `
      SELECT ja.*, j.title as job_title 
      FROM job_applications ja 
      LEFT JOIN jobs j ON ja.job_id = j.id 
      ORDER BY ja.created_at DESC
    `;
    const [rows] = await db.query(query);

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Get job applications error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch job applications",
    });
  }
};

export const getAllJobs = async (req, res) => {
  try {
    const { public: isPublic } = req.query;

    let query = "SELECT * FROM jobs";
    const params = [];

    if (isPublic === "true") {
      query += " WHERE is_active = TRUE";
    }

    query += " ORDER BY created_at DESC";

    const [rows] = await db.query(query, params);

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Get jobs error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch jobs",
    });
  }
};

// Get single job
export const getJobById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM jobs WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    console.error("Get job error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch job",
    });
  }
};

// Create job
export const createJob = async (req, res) => {
  try {
    const {
      title,
      location,
      workplace_type,
      experience_level,
      description,
      is_active,
    } = req.body;

    const isActiveValue = is_active === "true" || is_active === true ? 1 : 0;

    const [result] = await db.query(
      "INSERT INTO jobs (title, location, workplace_type, experience_level, description, is_active) VALUES (?, ?, ?, ?, ?, ?)",
      [
        title,
        location,
        workplace_type || "Onsite",
        experience_level,
        description,
        isActiveValue,
      ],
    );

    res.status(201).json({
      success: true,
      data: {
        id: result.insertId,
        title,
        location,
        workplace_type,
        experience_level,
        description,
        is_active: isActiveValue === 1,
      },
    });
  } catch (error) {
    console.error("Create job error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create job",
      error: error.message,
    });
  }
};

// Update job
export const updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      location,
      workplace_type,
      experience_level,
      description,
      is_active,
    } = req.body;

    // Check if job exists
    const [rows] = await db.query("SELECT * FROM jobs WHERE id = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const isActiveValue = is_active === "true" || is_active === true ? 1 : 0;

    await db.query(
      "UPDATE jobs SET title = ?, location = ?, workplace_type = ?, experience_level = ?, description = ?, is_active = ? WHERE id = ?",
      [
        title,
        location,
        workplace_type,
        experience_level,
        description,
        isActiveValue,
        id,
      ],
    );

    res.json({
      success: true,
      data: {
        id: parseInt(id),
        title,
        location,
        workplace_type,
        experience_level,
        description,
        is_active: isActiveValue === 1,
      },
    });
  } catch (error) {
    console.error("Update job error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update job",
    });
  }
};

// Delete job
export const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if job exists
    const [rows] = await db.query("SELECT * FROM jobs WHERE id = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    // Also delete/unlink applications related to this job if needed?
    // For now, foreign key ON DELETE SET NULL handles the relationship, but files remain.
    // If we want to clean up files, we'd need to fetch applications and delete files.
    // For simplicity, let's keep the files.

    await db.query("DELETE FROM jobs WHERE id = ?", [id]);

    res.json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.error("Delete job error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete job",
    });
  }
};

// Submit Application (Apply)
export const applyForJob = async (req, res) => {
  try {
    const { job_id, full_name, email, phone, country_code, message } = req.body;

    let cvUrl = "";

    // Handle CV upload
    if (req.file) {
      // Use 'applications' folder via existing uploadFile util (which prepends /uploads/applications)
      // Wait, uploadFile takes (file, folderName).
      // Let's create 'applications' folder in uploadFile logic if not exists.
      // Need to check fileUpload.js if it handles new folders dynamically?
      // Based on previous view, it does `ensureDirectoryExists`.
      cvUrl = await uploadFile(req.file, "applications");
    }

    const [result] = await db.query(
      "INSERT INTO job_applications (job_id, full_name, email, phone, country_code, message, cv_path) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        job_id || null,
        full_name,
        email,
        phone,
        country_code || "AE",
        message,
        cvUrl,
      ],
    );

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      data: {
        id: result.insertId,
      },
    });
  } catch (error) {
    console.error("Apply job error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to submit application",
      error: error.message,
    });
  }
};

// Delete job application
export const deleteJobApplication = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if application exists
    const [rows] = await db.query(
      "SELECT * FROM job_applications WHERE id = ?",
      [id],
    );
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    const application = rows[0];

    // Delete CV file if it exists
    if (application.cv_path) {
      await deleteFile(application.cv_path);
    }

    // Delete from database
    await db.query("DELETE FROM job_applications WHERE id = ?", [id]);

    res.json({
      success: true,
      message: "Job application deleted successfully",
    });
  } catch (error) {
    console.error("Delete job application error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete job application",
    });
  }
};
