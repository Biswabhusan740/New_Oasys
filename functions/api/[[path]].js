/**
 * Same-origin proxy to the OASYS CMS backend (Spring Boot).
 *
 * The backend rejects browser requests from unknown origins ("Invalid CORS request"),
 * so the site calls /api/* on its own domain and this function forwards the request
 * server-to-server, without the browser's Origin / Referer headers.
 * Works for API JSON and for media served from /api/v1/storage/**.
 */
const UPSTREAM_ORIGIN = "https://oasysrevamp.demoapplication.in";

const STRIP_REQUEST_HEADERS = [
  "host",
  "origin",
  "referer",
  "cf-connecting-ip",
  "cf-ipcountry",
  "cf-ray",
  "cf-visitor",
  "x-forwarded-for",
  "x-forwarded-proto",
  "x-real-ip",
];

export async function onRequest({ request }) {
  const incoming = new URL(request.url);
  const target = `${UPSTREAM_ORIGIN}${incoming.pathname}${incoming.search}`;

  const headers = new Headers(request.headers);
  STRIP_REQUEST_HEADERS.forEach((h) => headers.delete(h));

  const init = { method: request.method, headers, redirect: "follow" };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = request.body;
  }

  const upstream = await fetch(target, init);

  const responseHeaders = new Headers(upstream.headers);
  // Same-origin now; drop upstream CORS headers so they can't conflict.
  ["access-control-allow-origin", "access-control-allow-credentials", "vary"].forEach((h) =>
    responseHeaders.delete(h)
  );

  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });
}
