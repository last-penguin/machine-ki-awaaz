import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// base "./" so the built app works from any address (laptop or phone on the same Wi-Fi)
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: { outDir: "dist", chunkSizeWarningLimit: 1200 },
  server: { proxy: { "/api": "http://localhost:8600" } },
});
