import db from "../config/db.js";
import { uploadFile, deleteFile } from "../utils/fileUpload.js";

// Get all gallery images
export const getAllGalleryImages = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM gallery ORDER BY created_at DESC",
    );

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Get gallery images error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch gallery images",
    });
  }
};

// Get single gallery image
export const getGalleryImageById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM gallery WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Gallery image not found",
      });
    }

    res.json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    console.error("Get gallery image error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch gallery image",
    });
  }
};

// Add gallery image
// Add gallery image(s)
export const addGalleryImage = async (req, res) => {
  try {
    const { title } = req.body;

    console.log("Add Gallery Image Request Body:", req.body);
    console.log("Add Gallery Image Request Files:", req.files);

    const uploadedImages = [];

    // Handle multiple file upload (multipart/form-data)
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const imageUrl = await uploadFile(file, "gallery");
        uploadedImages.push(imageUrl);
      }
    } else {
      return res.status(400).json({
        success: false,
        message: "No images provided",
      });
    }

    const insertedData = [];

    // Insert each image into database
    for (const imageUrl of uploadedImages) {
      const [result] = await db.query(
        "INSERT INTO gallery (title, image) VALUES (?, ?)",
        [title || "Gallery Image", imageUrl],
      );
      insertedData.push({
        id: result.insertId,
        title: title || "Gallery Image",
        image: imageUrl,
      });
    }

    res.status(201).json({
      success: true,
      data: insertedData, // Returns array of created images
      count: insertedData.length,
    });
  } catch (error) {
    console.error("Add gallery image error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to add gallery images",
      error: error.message,
    });
  }
};

// Delete gallery image
export const deleteGalleryImage = async (req, res) => {
  try {
    const { id } = req.params;

    // Get image to delete file
    const [rows] = await db.query("SELECT * FROM gallery WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Gallery image not found",
      });
    }

    const imageData = rows[0];

    // Delete file if exists
    if (imageData.image) {
      await deleteFile(imageData.image);
    }

    // Delete record
    await db.query("DELETE FROM gallery WHERE id = ?", [id]);

    res.json({
      success: true,
      message: "Gallery image deleted successfully",
    });
  } catch (error) {
    console.error("Delete gallery image error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete gallery image",
    });
  }
};
