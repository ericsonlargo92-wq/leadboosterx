import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";

// Media in /public isn't content-hashed, so cache it for a week (and serve stale while revalidating)
// instead of the default "always revalidate". Rename a file if it must change immediately.
const media = { headers: { "cache-control": "public, max-age=604800, stale-while-revalidate=86400" } };

// Content pages are the same for every visitor, so Vercel caches the rendered HTML at its edge (ISR) instead of
// rendering each visit in the function region (iad1). Refreshed hourly and on every deploy.
const page = { isr: 3600 };

export default defineConfig({
  server: { port: 3000 },
  resolve: {
    alias: { "~": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  plugins: [
    tailwindcss(),
    tanstackStart(),
    nitro({
      routeRules: {
        "/**": {
          headers: {
            "x-content-type-options": "nosniff",
            "referrer-policy": "strict-origin-when-cross-origin",
            "x-frame-options": "SAMEORIGIN",
            "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
          },
        },
        "/": page,
        // "/projects/**" (videos) below also matches the page itself; keep the page's HTML revalidating.
        "/projects": { ...page, headers: { "cache-control": "public, max-age=0, must-revalidate" } },
        "/services": page,
        "/certification": page,
        "/about": page,
        "/contact": page,
        "/book-a-call": page,
        "/privacy": page,
        "/images/**": media,
        "/projects/**": media,
        "/broll/**": media,
        "/audio/**": media,
      },
    }),
    viteReact(),
  ],
});
