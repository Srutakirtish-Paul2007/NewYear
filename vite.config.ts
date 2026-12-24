import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: "/NewYear/",
  build: {
    assetsInlineLimit: 512 * 1024
  },
  server: {
    port: 5173,
    strictPort: false,
    open: false
  }
});
