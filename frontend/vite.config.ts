import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  server: {
    port: 5173,
    host: "0.0.0.0",
    headers: {
      // Google Identity Services uses a popup/postMessage flow in development.
      "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
    },
    // Keep browser requests on the same origin during local development.
    // Production uses frontend/nginx.conf for the equivalent /api/ proxy.
    proxy: {
      "/api": {
        target: process.env.VITE_API_PROXY_TARGET || "http://localhost:8080",
        changeOrigin: true,
      },
    },
  },
});
