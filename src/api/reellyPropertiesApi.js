import axios from "axios";

// API configuration
// API configuration
// We now point to our own backend proxy to avoid CORS issues
// VITE_API_URL is usually '/api' in production or 'http://localhost:5000/api' locally
const API_BASE_URL = `${import.meta.env.VITE_API_URL || "/api"}/reelly`;

// Create an Axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    accept: "application/json",
    // API Key is now handled by the backend proxy for security
  },
});

// API functions
export const fetchProjects = async () => {
  try {
    const response = await apiClient.get("/clients/projects");
    return response.data;
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw error;
  }
};

export const fetchProjectById = async (id) => {
  try {
    const response = await apiClient.get(`/clients/projects/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching project ${id}:`, error);
    throw error;
  }
};

export default apiClient;
