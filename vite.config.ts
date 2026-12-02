import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Relative files let the same build work at username.github.io/repository/.
  base: "./",
  plugins: [react()],
});
