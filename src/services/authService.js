import api from "./api";

/**
 * Authentication Service
 * Handles all authentication-related API calls
 */

export const authService = {
  /**
   * Login with email and password
   * @param {string} email
   * @param {string} password
   * @returns {Promise<{success: boolean, token: string, user: object}>}
   */
  login: async (email, password) => {
    try {
      const response = await api.post("/auth/login", { email, password });

      if (response.data.success && response.data.token) {
        // Store token in localStorage
        localStorage.setItem("authToken", response.data.token);
        localStorage.setItem("adminUser", JSON.stringify(response.data.user));
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Verify current token
   * @returns {Promise<{success: boolean, user: object}>}
   */
  verifyToken: async () => {
    try {
      const response = await api.get("/auth/verify");
      return response.data;
    } catch (error) {
      // Clear invalid token
      localStorage.removeItem("authToken");
      localStorage.removeItem("adminUser");
      throw error;
    }
  },

  /**
   * Logout current user
   * @returns {Promise<{success: boolean}>}
   */
  logout: async () => {
    try {
      const response = await api.post("/auth/logout");

      // Clear local storage
      localStorage.removeItem("authToken");
      localStorage.removeItem("adminUser");

      return response.data;
    } catch (error) {
      // Clear local storage even if API call fails
      localStorage.removeItem("authToken");
      localStorage.removeItem("adminUser");
      throw error;
    }
  },
};

export default authService;
