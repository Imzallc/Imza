import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.ico", "apple-touch-icon.png", "mask-icon.svg"],
      manifest: {
        name: "Imza premium properties",
        short_name: "Imza",
        description: "Premium Properties",
        theme_color: "#152464",
        background_color: "#152464",
        icons: [
          {
            src: "/src/assets/icons/icon192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/src/assets/icons/icon512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "/src/assets/icons/splash.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
    }),
  ],
  server: {
    proxy: {
      "/api": {
        target: "https://api-reelly.up.railway.app",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
