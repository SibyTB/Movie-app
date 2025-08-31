// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })




import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174, // you said your app runs here
    proxy: {
      // Everything starting with /api will go to your backend
      "/api": {
        target: "http://localhost:5052",
        changeOrigin: true,
      },
    },
  },
});