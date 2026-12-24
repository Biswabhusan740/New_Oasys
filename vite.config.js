import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  envDir: './',
  envPrefix: ['VITE_', 'APP_'],
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // keep Vite's runtime helpers in the always-loaded chunk, not the three.js one
          if (id.includes("vite/preload-helper") || id.includes("vite/modulepreload-polyfill") || id.includes("commonjsHelpers")) return "vendor-react";
          if (!id.includes("node_modules")) return;
          const m = (pkgs) => pkgs.some((p) => id.includes(`/node_modules/${p}/`));
          if (m(["react", "react-dom", "react-router-dom", "react-router", "react-redux", "@reduxjs/toolkit", "scheduler"])) return "vendor-react";
          if (m(["@mui/material", "@emotion/react", "@emotion/styled"])) return "vendor-mui";
          if (m(["motion", "framer-motion", "motion-dom", "motion-utils", "gsap", "lenis"])) return "vendor-motion";
          // three.js stack stays in its own chunk and is only fetched by routes that need it
          if (m(["three", "@react-three", "three-stdlib", "postprocessing", "maath", "@react-spring"])) return "vendor-three";
        },
      },
    },
  },
  preview: {
    host: "0.0.0.0",
    port: 4173,
  },
  server: {
    host: "0.0.0.0",
    port: 3000,
    proxy: {
      "/api": {
        target: "https://oasysrevamp.demoapplication.in/",
        changeOrigin: true,
        secure: false,
        timeout: 6000,
        bypass: (req) => {
          // Content and media are static (public/api/**); only non-GET (contact form) is proxied.
          if (req.method === "GET" || req.method === "HEAD") {
            if (req.url && (req.url.includes("backvideo") || req.url.includes("erasio_backvideo"))) {
              return "/assets/video/backvideo.mp4";
            }
            if (req.url && req.url.includes("about-hero")) {
              return "/assets/video/about-hero.mp4";
            }
            return req.url;
          }
          if (req.url && (req.url.includes("backvideo") || req.url.includes("erasio_backvideo"))) {
            return "/assets/video/backvideo.mp4";
          }
          if (req.url && req.url.includes("about-hero")) {
            return "/assets/video/about-hero.mp4";
          }
        },
      },
    },
  },
});
