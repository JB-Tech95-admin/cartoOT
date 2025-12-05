import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const BASE_URL = process.env.VITE_API_BASE_URL || "http://31.220.94.42:5353/";

export default defineConfig({
  plugins: [react()],
  
  server: {
    port: 5173,
    proxy: {
      '/geoserver': {
          target: BASE_URL,
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/geoserver/, '/geoserver'),
      },
    },
  },
});
