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
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom", "react-redux", "@reduxjs/toolkit"],
          "vendor-mui": ["@mui/material", "@emotion/react", "@emotion/styled"],
          "vendor-motion": ["motion", "gsap", "lenis"],
          "vendor-three": ["three", "@react-three/fiber", "@react-three/drei"],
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
