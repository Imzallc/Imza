/**
 * Utility function to resolve image URLs
 * Handles both local development (proxying to backend) and production paths
 *
 * @param {string} imagePath - The image path or URL
 * @returns {string} The full image URL
 */
export const getImageUrl = (imagePath) => {
  if (!imagePath) return "";

  // If it's a base64 data URI or already a full URL, return as is
  if (
    imagePath.startsWith("data:") ||
    imagePath.startsWith("http://") ||
    imagePath.startsWith("https://") ||
    imagePath.startsWith("blob:")
  ) {
    return imagePath;
  }

  if (imagePath.startsWith("/uploads")) {
    const apiUrl = import.meta.env.VITE_API_URL;

    // If no API URL provided, assume same origin /uploads
    if (!apiUrl) return imagePath;

    try {
      // Create URL object to extract origin (protocol + host + port)
      // We provide window.location.origin as base in case apiUrl is relative (/api)
      const url = new URL(apiUrl, window.location.origin);

      // Safety: If we are on live domain, but apiUrl somehow points to localhost
      // return the relative path instead to prevent "localhost" in src
      if (
        url.hostname === "localhost" &&
        window.location.hostname !== "localhost"
      ) {
        return imagePath;
      }

      return `${url.origin}${imagePath}`;
    } catch {
      // Fallback: assume relative path works (e.g., in production same domain)
      return imagePath;
    }
  }

  // For other local assets (imported via Vite), return as is
  return imagePath;
};
