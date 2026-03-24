import db from "../config/db.js";
import { uploadFile, deleteFile } from "../utils/fileUpload.js";

const parseJsonField = (value) => {
  if (!value) return null;
  if (typeof value === "string") {
    try {
      return JSON.parse(value);
    } catch {
      return null;
    }
  }
  return value;
};

const mapProperty = (row) => ({
  ...row,
  types: parseJsonField(row.types) || [],
  gallery_images: parseJsonField(row.gallery_images) || [],
  key_highlights: parseJsonField(row.key_highlights) || [],
});

// Get all properties
export const getAllProperties = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM properties ORDER BY created_at DESC",
    );
    res.json({ success: true, data: rows.map(mapProperty) });
  } catch (error) {
    console.error("Get properties error:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch properties" });
  }
};

// Get single property
export const getPropertyById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM properties WHERE id = ?", [
      id,
    ]);

    if (rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Property not found" });
    }

    res.json({ success: true, data: mapProperty(rows[0]) });
  } catch (error) {
    console.error("Get property error:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch property" });
  }
};

// Create property
export const createProperty = async (req, res) => {
  try {
    const {
      title,
      types,
      address,
      price,
      image,
      description,
      starting_price,
      handover_date,
      total_area,
      property_type,
      location_name,
      map_lat,
      map_lng,
      key_highlights,
      brochure_url,
      is_verified,
      mobile_image,
    } = req.body;

    // --- Hero image ---
    let imageUrl = "";
    if (req.files && req.files["image"] && req.files["image"][0]) {
      imageUrl = await uploadFile(req.files["image"][0], "properties");
    } else if (image) {
      imageUrl = image;
    }

    // --- Hero Mobile image ---
    let mobileImageUrl = "";
    if (
      req.files &&
      req.files["mobile_image"] &&
      req.files["mobile_image"][0]
    ) {
      mobileImageUrl = await uploadFile(
        req.files["mobile_image"][0],
        "properties",
      );
    } else if (mobile_image) {
      mobileImageUrl = mobile_image;
    }

    // --- Gallery images (up to 5) ---
    let galleryUrls = [];
    if (req.files && req.files["gallery_images"]) {
      for (const file of req.files["gallery_images"].slice(0, 5)) {
        const url = await uploadFile(file, "properties/gallery");
        galleryUrls.push(url);
      }
    }
    // Also support passing existing URLs as JSON string
    const existingGallery = parseJsonField(req.body.gallery_images);
    if (Array.isArray(existingGallery) && galleryUrls.length === 0) {
      galleryUrls = existingGallery.slice(0, 5);
    }

    const typesJson =
      typeof types === "string" ? types : JSON.stringify(types || []);
    const highlightsJson =
      typeof key_highlights === "string"
        ? key_highlights
        : JSON.stringify(key_highlights || []);
    const galleryJson = JSON.stringify(galleryUrls);

    const [result] = await db.query(
      `INSERT INTO properties
        (title, types, address, price, image, mobile_image,
         description, starting_price, handover_date,
         total_area, property_type, location_name,
         map_lat, map_lng, gallery_images, key_highlights, brochure_url, is_verified)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title,
        typesJson,
        address,
        price,
        imageUrl,
        mobileImageUrl,
        description || null,
        starting_price || null,
        handover_date || null,
        total_area || null,
        property_type || null,
        location_name || null,
        map_lat || null,
        map_lng || null,
        galleryJson,
        highlightsJson,
        brochure_url || null,
        is_verified === "true" || is_verified === true || is_verified === 1
          ? 1
          : 0,
      ],
    );

    const [newRows] = await db.query("SELECT * FROM properties WHERE id = ?", [
      result.insertId,
    ]);
    res.status(201).json({ success: true, data: mapProperty(newRows[0]) });
  } catch (error) {
    console.error("Create property error:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to create property" });
  }
};

// Update property
export const updateProperty = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      types,
      address,
      price,
      image,
      description,
      starting_price,
      handover_date,
      total_area,
      property_type,
      location_name,
      map_lat,
      map_lng,
      key_highlights,
      brochure_url,
      is_verified,
      mobile_image,
    } = req.body;

    const [rows] = await db.query("SELECT * FROM properties WHERE id = ?", [
      id,
    ]);
    if (rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Property not found" });
    }

    const existing = rows[0];

    // --- Hero image ---
    let imageUrl = existing.image;
    if (req.files && req.files["image"] && req.files["image"][0]) {
      if (existing.image && existing.image.startsWith("/uploads/")) {
        await deleteFile(existing.image);
      }
      imageUrl = await uploadFile(req.files["image"][0], "properties");
    } else if (image && image !== existing.image) {
      imageUrl = image;
    }

    // --- Hero Mobile image ---
    let mobileImageUrl = existing.mobile_image;
    if (
      req.files &&
      req.files["mobile_image"] &&
      req.files["mobile_image"][0]
    ) {
      if (
        existing.mobile_image &&
        existing.mobile_image.startsWith("/uploads/")
      ) {
        await deleteFile(existing.mobile_image);
      }
      mobileImageUrl = await uploadFile(
        req.files["mobile_image"][0],
        "properties",
      );
    } else if (mobile_image && mobile_image !== existing.mobile_image) {
      mobileImageUrl = mobile_image;
    }

    // --- Gallery images ---
    let galleryUrls = parseJsonField(existing.gallery_images) || [];

    if (
      req.files &&
      req.files["gallery_images"] &&
      req.files["gallery_images"].length > 0
    ) {
      // Replace gallery with new uploads (still keep total ≤ 5)
      const newUploads = [];
      for (const file of req.files["gallery_images"].slice(0, 5)) {
        const url = await uploadFile(file, "properties/gallery");
        newUploads.push(url);
      }
      galleryUrls = newUploads;
    } else if (req.body.gallery_images !== undefined) {
      const parsed = parseJsonField(req.body.gallery_images);
      if (Array.isArray(parsed)) {
        galleryUrls = parsed.slice(0, 5);
      }
    }

    const typesJson =
      typeof types === "string" ? types : JSON.stringify(types || []);
    const highlightsJson =
      typeof key_highlights === "string"
        ? key_highlights
        : JSON.stringify(key_highlights || []);
    const galleryJson = JSON.stringify(galleryUrls);

    await db.query(
      `UPDATE properties SET
        title = ?, types = ?, address = ?, price = ?, image = ?, mobile_image = ?,
        description = ?, starting_price = ?, handover_date = ?,
        total_area = ?, property_type = ?, location_name = ?,
        map_lat = ?, map_lng = ?, gallery_images = ?, key_highlights = ?, brochure_url = ?,
        is_verified = ?
       WHERE id = ?`,
      [
        title,
        typesJson,
        address,
        price,
        imageUrl,
        mobileImageUrl,
        description || null,
        starting_price || null,
        handover_date || null,
        total_area || null,
        property_type || null,
        location_name || null,
        map_lat || null,
        map_lng || null,
        galleryJson,
        highlightsJson,
        brochure_url || null,
        is_verified === "true" || is_verified === true || is_verified === 1
          ? 1
          : 0,
        id,
      ],
    );

    const [updatedRows] = await db.query(
      "SELECT * FROM properties WHERE id = ?",
      [id],
    );
    res.json({ success: true, data: mapProperty(updatedRows[0]) });
  } catch (error) {
    console.error("Update property error:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to update property" });
  }
};

// Delete property
export const deleteProperty = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query("SELECT * FROM properties WHERE id = ?", [
      id,
    ]);
    if (rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Property not found" });
    }

    const propertyData = rows[0];

    // Delete hero image
    if (propertyData.image) await deleteFile(propertyData.image);

    // Delete hero mobile image
    if (propertyData.mobile_image) await deleteFile(propertyData.mobile_image);

    // Delete gallery images
    const gallery = parseJsonField(propertyData.gallery_images) || [];
    for (const url of gallery) {
      await deleteFile(url);
    }

    await db.query("DELETE FROM properties WHERE id = ?", [id]);

    res.json({ success: true, message: "Property deleted successfully" });
  } catch (error) {
    console.error("Delete property error:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to delete property" });
  }
};
