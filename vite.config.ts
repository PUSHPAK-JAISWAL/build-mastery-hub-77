import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// Static SPA build for GitHub Pages.
// `base` matches the repo name so asset URLs resolve on
// https://<user>.github.io/build-mastery-hub-77/
export default defineConfig({
  base: "/build-mastery-hub-77/",
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  server: {
    host: "::",
    port: 8080,
  },
});
