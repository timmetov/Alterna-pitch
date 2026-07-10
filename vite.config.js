import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// IMPORTANT for GitHub Pages: set `base` to "/<your-repo-name>/"
// e.g. if your repo is github.com/yourname/alterna-pitch, use base: "/alterna-pitch/"
// If you deploy on Vercel/Netlify instead of GitHub Pages, set base back to "/".
export default defineConfig({
  plugins: [react()],
  base: "/Alterna-pitch/",
});
