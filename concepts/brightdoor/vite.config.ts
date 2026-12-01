import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.VITE_BASE || "/concepts/brightdoor/",
  plugins: [react()],
  build: { assetsInlineLimit: 0, outDir: process.env.VITE_OUT || "dist" },
});
