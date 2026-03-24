import axios from "axios";

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://imza.ae/api",
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common errors
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;

      if (status === 401) {
        // Unauthorized - clear token and redirect to login
        localStorage.removeItem("authToken");
        localStorage.removeItem("adminUser");

        // Only redirect if we're on an admin route (not public routes)
        if (
          window.location.pathname.startsWith("/admin") &&
          !window.location.pathname.includes("/admin/login")
        ) {
          window.location.href = "/admin/login";
        }
      }

      // Return error message from server
      return Promise.reject(data.message || "An error occurred");
    } else if (error.request) {
      // Request made but no response
      return Promise.reject("Network error. Please check your connection.");
    } else {
      // Something else happened
      return Promise.reject(error.message || "An error occurred");
    }
  },
);

export default api;
