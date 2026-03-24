import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Base upload directory
const UPLOAD_DIR = path.join(__dirname, "../../uploads");

// Ensure upload directories exist
const ensureDirectoryExists = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

// Initialize upload directories
["properties", "properties/gallery", "services", "team", "gallery"].forEach(
  (folder) => {
    ensureDirectoryExists(path.join(UPLOAD_DIR, folder));
  },
);

// Generate unique filename
export const generateFileName = (originalName) => {
  const timestamp = Date.now();
  const randomString = Math.random().toString(36).substring(2, 11);
  const ext = path.extname(originalName);
  const nameWithoutExt = path.basename(originalName, ext);
  return `${timestamp}_${randomString}_${nameWithoutExt}${ext}`;
};

// Upload file to local storage
export const uploadFile = async (file, folder) => {
  try {
    const uploadPath = path.join(UPLOAD_DIR, folder);
    ensureDirectoryExists(uploadPath);

    const fileName = generateFileName(file.originalname);
    const filePath = path.join(uploadPath, fileName);

    // Write file to disk
    await fs.promises.writeFile(filePath, file.buffer);

    // Return relative URL path
    return `/uploads/${folder}/${fileName}`;
  } catch (error) {
    console.error("Error uploading file:", error);
    throw new Error("Failed to upload file");
  }
};

// Delete file from local storage
export const deleteFile = async (fileUrl) => {
  try {
    if (!fileUrl || !fileUrl.startsWith("/uploads/")) {
      return; // Not a local file URL
    }

    // Convert URL to file path
    const relativePath = fileUrl.replace("/uploads/", "");
    const filePath = path.join(UPLOAD_DIR, relativePath);

    // Check if file exists and delete
    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath);
    }
  } catch (error) {
    console.error("Error deleting file:", error);
    // Don't throw error, just log it
  }
};
