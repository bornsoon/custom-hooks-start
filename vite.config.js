import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://gxzrwj-3000.csb.app",
        changeOrigin: true,
      },
      "/images": {
        target: "https://gxzrwj-3000.csb.app",
        changeOrigin: true,
      },
    },
  },
});
