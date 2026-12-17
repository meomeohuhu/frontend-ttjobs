import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  define: {
    global: "globalThis"
  },
  server: {
    port: 5173,
    proxy: {
      "/api/ai/career-roadmap": {
        target: "http://localhost:8000",
        changeOrigin: true
      },
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true
      },
      "/ws": {
        target: "http://localhost:8080",
        ws: true,
        changeOrigin: true
      }
    }
  }
});
