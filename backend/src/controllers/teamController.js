import db from "../config/db.js";
import { uploadFile, deleteFile } from "../utils/fileUpload.js";

// Get all team members
export const getAllTeamMembers = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM team ORDER BY created_at DESC",
    );

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Get team members error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch team members",
    });
  }
};

// Get single team member
export const getTeamMemberById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM team WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Team member not found",
      });
    }

    res.json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    console.error("Get team member error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch team member",
    });
  }
};

// Create team member
export const createTeamMember = async (req, res) => {
  try {
    const {
      name,
      role,
      email,
      mobile,
      industry_experience,
      description,
      action,
      image,
    } = req.body;

    console.log("Create Team Member Request Body:", req.body);
    console.log("Create Team Member Request File:", req.file);

    let imageUrl = "";

    // Handle image upload if file is provided (multipart/form-data)
    if (req.file) {
      imageUrl = await uploadFile(req.file, "team");
    }
    // Handle base64 image string (from JSON body)
    else if (image) {
      imageUrl = image;
    }

    const actionValue = action === "true" || action === true ? 1 : 0;

    const [result] = await db.query(
      "INSERT INTO team (name, role, email, mobile, industry_experience, description, action, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [
        name,
        role,
        email,
        mobile,
        industry_experience,
        description,
        actionValue,
        imageUrl,
      ],
    );

    res.status(201).json({
      success: true,
      data: {
        id: result.insertId,
        name,
        role,
        email,
        mobile,
        industry_experience,
        description,
        action: actionValue === 1,
        image: imageUrl,
      },
    });
  } catch (error) {
    console.error("Create team member error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create team member",
      error: error.message,
    });
  }
};

// Update team member
export const updateTeamMember = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      role,
      email,
      mobile,
      industry_experience,
      description,
      action,
      image,
    } = req.body;

    console.log("Update Team Member Request Body:", req.body);
    console.log("Update Team Member Request File:", req.file);

    // Get existing team member
    const [rows] = await db.query("SELECT * FROM team WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Team member not found",
      });
    }

    const existingData = rows[0];
    let imageUrl = existingData.image;

    // Handle new file upload (multipart/form-data)
    if (req.file) {
      if (existingData.image && existingData.image.startsWith("/uploads/")) {
        await deleteFile(existingData.image);
      }
      imageUrl = await uploadFile(req.file, "team");
    }
    // Handle base64 image string (from JSON body)
    else if (image && image !== existingData.image) {
      imageUrl = image;
    }

    const actionValue = action === "true" || action === true ? 1 : 0;

    await db.query(
      "UPDATE team SET name = ?, role = ?, email = ?, mobile = ?, industry_experience = ?, description = ?, action = ?, image = ? WHERE id = ?",
      [
        name,
        role,
        email,
        mobile,
        industry_experience,
        description,
        actionValue,
        imageUrl,
        id,
      ],
    );

    res.json({
      success: true,
      data: {
        id: parseInt(id),
        name,
        role,
        email,
        mobile,
        industry_experience,
        description,
        action: actionValue === 1,
        image: imageUrl,
      },
    });
  } catch (error) {
    console.error("Update team member error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update team member",
    });
  }
};

// Delete team member
export const deleteTeamMember = async (req, res) => {
  try {
    const { id } = req.params;

    // Get team member to delete associated image
    const [rows] = await db.query("SELECT * FROM team WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Team member not found",
      });
    }

    const teamData = rows[0];

    // Delete image if exists
    if (teamData.image) {
      await deleteFile(teamData.image);
    }

    // Delete record
    await db.query("DELETE FROM team WHERE id = ?", [id]);

    res.json({
      success: true,
      message: "Team member deleted successfully",
    });
  } catch (error) {
    console.error("Delete team member error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete team member",
    });
  }
};
