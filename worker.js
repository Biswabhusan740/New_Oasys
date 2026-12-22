import { onRequest } from "./functions/api/[[path]].js";

// Cloudflare Workers (static assets) entry: proxy /api/*, serve everything else from ./dist (SPA).
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
      if (request.method === "GET" || request.method === "HEAD") {
        let assetPath = null;
        if (url.pathname.includes("backvideo")) assetPath = "/assets/video/backvideo.mp4";
        else if (url.pathname.includes("about-hero")) assetPath = "/assets/video/about-hero.mp4";
        if (assetPath) {
          return env.ASSETS.fetch(new Request(new URL(assetPath, request.url), request));
        }
      }
      // Content + media are static files in ./dist (served below); only form POSTs hit the backend.
      if (request.method === "GET" || request.method === "HEAD") {
        return env.ASSETS.fetch(request);
      }
      return onRequest({ request, env });
    }

    return env.ASSETS.fetch(request);
  },
};
