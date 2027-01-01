// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Production URL — used for canonical links, Open Graph URLs and the sitemap.
  site: "https://mhrekyy.vercel.app",
  // Fully static HTML output; Vercel serves the `dist/` folder as-is.
  output: "static",
  // /about → about/index.html, so every host (incl. Vercel without extra
  // config) serves it. Canonical URLs and the sitemap use the trailing slash.
  build: {
    format: "directory",
  },
  devToolbar: { enabled: false },
  integrations: [react(), sitemap()],
  vite: {
    // VITE_APP_ is the prefix of the EmailJS variables on Vercel.
    envPrefix: ["PUBLIC_", "VITE_APP_"],
    plugins: [tailwindcss()],
  },
});
