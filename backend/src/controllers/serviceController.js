import db from "../config/db.js";
import { uploadFile, deleteFile } from "../utils/fileUpload.js";

// Get all services
export const getAllServices = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM services ORDER BY created_at DESC",
    );

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Get services error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch services",
    });
  }
};

// Get single service
export const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM services WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    console.error("Get service error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch service",
    });
  }
};

// Create service
export const createService = async (req, res) => {
  try {
    const { title, description, image } = req.body;

    let imageUrl = "";

    // Handle image upload if file is provided (multipart/form-data)
    if (req.file) {
      imageUrl = await uploadFile(req.file, "services");
    }
    // Handle base64 image string (from JSON body)
    else if (image) {
      imageUrl = image;
    }

    const [result] = await db.query(
      "INSERT INTO services (title, description, image) VALUES (?, ?, ?)",
      [title, description, imageUrl],
    );

    res.status(201).json({
      success: true,
      data: {
        id: result.insertId,
        title,
        description,
        image: imageUrl,
      },
    });
  } catch (error) {
    console.error("Create service error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create service",
    });
  }
};

// Update service
export const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, image } = req.body;

    // Get existing service
    const [rows] = await db.query("SELECT * FROM services WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    const existingData = rows[0];
    let imageUrl = existingData.image;

    // Handle new file upload (multipart/form-data)
    if (req.file) {
      if (existingData.image && existingData.image.startsWith("/uploads/")) {
        await deleteFile(existingData.image);
      }
      imageUrl = await uploadFile(req.file, "services");
    }
    // Handle base64 image string (from JSON body)
    else if (image && image !== existingData.image) {
      imageUrl = image;
    }

    await db.query(
      "UPDATE services SET title = ?, description = ?, image = ? WHERE id = ?",
      [title, description, imageUrl, id],
    );

    res.json({
      success: true,
      data: {
        id: parseInt(id),
        title,
        description,
        image: imageUrl,
      },
    });
  } catch (error) {
    console.error("Update service error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update service",
    });
  }
};

// Delete service
export const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    // Get service to delete associated image
    const [rows] = await db.query("SELECT * FROM services WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    const serviceData = rows[0];

    // Delete image if exists
    if (serviceData.image) {
      await deleteFile(serviceData.image);
    }

    // Delete record
    await db.query("DELETE FROM services WHERE id = ?", [id]);

    res.json({
      success: true,
      message: "Service deleted successfully",
    });
  } catch (error) {
    console.error("Delete service error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete service",
    });
  }
};
