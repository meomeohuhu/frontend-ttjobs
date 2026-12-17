import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Strip browser Origin on same-origin dev proxy so public tunnels (e.g. trycloudflare.com) pass backend CORS cleanly.
const stripOriginProxy = (proxy) => {
  proxy.on("proxyReq", (proxyReq) => proxyReq.removeHeader("origin"));
  proxy.on("proxyReqWs", (proxyReq) => proxyReq.removeHeader("origin"));
};

export default defineConfig({
  plugins: [react()],
  define: {
    global: "globalThis"
  },
  server: {
    host: true,
    port: 5173,
    allowedHosts: true,
    proxy: {
      "/api/ai/career-roadmap": {
        target: "http://localhost:8000",
        changeOrigin: true,
        configure: stripOriginProxy
      },
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
        configure: stripOriginProxy
      },
      "/ws": {
        target: "http://localhost:8080",
        ws: true,
        changeOrigin: true,
        configure: stripOriginProxy
      }
    }
  }
});
