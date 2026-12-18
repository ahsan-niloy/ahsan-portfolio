// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";

import tailwind from "@astrojs/tailwind";

import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  integrations: [react(), tailwind(), mdx()],
  // Addresses from the previous site, so old links and search results still land somewhere.
  redirects: {
    "/skinsenceproproject": "/projects/skinsense",
    "/sitegardianproject": "/projects/siteguardian",
    "/luxestudiosproject": "/#projects",
    "/contact": "/#contact",
    "/blog": "/",
    "/blog/how-to-optimize-website": "/",
    "/blog/mastering-the-art-of-design": "/",
    "/blog/responsive-design": "/",
  },
});
