import express from "express";

const router = express.Router();

const REELLY_API_URL = "https://api-reelly.up.railway.app/api/v2";
const API_KEY =
  "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJjbGllbnRfbmFtZSI6IkltemEgUHJlbWl1bSBQcm9wZXJ0aWVzIn0.vYYQkTPTpKfaFzZHUzyDIEXBnG6OmhkdA-ecQwXs-qlNbPnsxSpX00J_9JW2cybnrU_36cS8QItbAmsimxZNxA";

const headers = {
  accept: "application/json",
  "X-API-Key": API_KEY,
};

// Route: GET /api/reelly/projects
router.get("/projects", async (req, res) => {
  try {
    const response = await fetch(`${REELLY_API_URL}/clients/projects`, {
      headers,
    });
    if (!response.ok) {
      const errorText = await response.text();
      console.error(
        `Reelly API Error: ${response.status} ${response.statusText}`,
        errorText,
      );
      return res.status(response.status).json({
        message: "Error fetching data from Reelly API",
        details: errorText,
      });
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching projects:", error);
    res.status(500).json({
      message: "Internal server error connecting to Reelly API",
      error: error.message,
    });
  }
});

// Route: GET /api/reelly/projects/:id
router.get("/projects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const response = await fetch(`${REELLY_API_URL}/clients/projects/${id}`, {
      headers,
    });
    if (!response.ok) {
      const errorText = await response.text();
      console.error(
        `Reelly API Error: ${response.status} ${response.statusText}`,
        errorText,
      );
      return res.status(response.status).json({
        message: "Error fetching data from Reelly API",
        details: errorText,
      });
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error(`Error fetching project ${req.params.id}:`, error);
    res.status(500).json({
      message: "Internal server error connecting to Reelly API",
      error: error.message,
    });
  }
});

export default router;
