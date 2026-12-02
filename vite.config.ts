import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => ({
  base: mode === "production" ? "/orchard/" : "/",
  plugins: [react()],
  build: {
    target: "es2022",
  },
}));
