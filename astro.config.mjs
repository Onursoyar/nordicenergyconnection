import { defineConfig } from "astro/config";

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow.
// When the real domain is connected: SITE_URL=https://www.nordicenergyconnection.com and BASE_PATH=/
export default defineConfig({
  site: process.env.SITE_URL || "https://www.nordicenergyconnection.com",
  base: process.env.BASE_PATH || "/",
});
