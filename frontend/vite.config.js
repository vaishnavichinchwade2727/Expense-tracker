// Vite config file.
// The proxy sends /api requests from React (port 5173)
// to the backend (port 5000).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});
