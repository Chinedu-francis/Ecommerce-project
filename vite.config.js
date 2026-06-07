import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: "/ecommerce-project/",
  plugins: [react({
  babel: {
    plugins: [['babel-plugin-react-compiler', { target: '19' }]],
  },
})],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3000"
      },
      "/images": {
        target: "http://localhost:3000"
      },
    },
  },
});
