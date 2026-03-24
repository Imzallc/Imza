import db from "../config/db.js";

// Get all inquiries
export const getAllInquiries = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM inquiries ORDER BY created_at DESC",
    );

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Get inquiries error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch inquiries",
    });
  }
};

// Get single inquiry
export const getInquiryById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM inquiries WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    res.json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    console.error("Get inquiry error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch inquiry",
    });
  }
};

// Create inquiry (public endpoint - from contact form)
export const createInquiry = async (req, res) => {
  try {
    const { name, email, phone, message, userType, countryCode } = req.body;

    const [result] = await db.query(
      "INSERT INTO inquiries (name, email, phone, message, user_type, country_code, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        name,
        email,
        phone,
        message,
        userType || "Individual",
        countryCode || "",
        "unread",
      ],
    );

    res.status(201).json({
      success: true,
      data: {
        id: result.insertId,
        name,
        email,
        phone,
        message,
        userType: userType || "Individual",
        countryCode: countryCode || "",
        status: "unread",
      },
    });
  } catch (error) {
    console.error("Create inquiry error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to submit inquiry",
    });
  }
};

// Update inquiry status
export const updateInquiryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    const validStatuses = ["unread", "read", "responded"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    // Check if inquiry exists
    const [rows] = await db.query("SELECT * FROM inquiries WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    await db.query("UPDATE inquiries SET status = ? WHERE id = ?", [
      status,
      id,
    ]);

    res.json({
      success: true,
      data: {
        ...rows[0],
        status,
      },
    });
  } catch (error) {
    console.error("Update inquiry status error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update inquiry status",
    });
  }
};

// Delete inquiry
export const deleteInquiry = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if inquiry exists
    const [rows] = await db.query("SELECT * FROM inquiries WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    await db.query("DELETE FROM inquiries WHERE id = ?", [id]);

    res.json({
      success: true,
      message: "Inquiry deleted successfully",
    });
  } catch (error) {
    console.error("Delete inquiry error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete inquiry",
    });
  }
};
