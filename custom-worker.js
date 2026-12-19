// Wraps the OpenNext worker so video files answer byte-range requests (HTTP 206).
// Workers static assets always return the whole file, and iPhone Safari won't
// play an MP4 without range support. wrangler.jsonc sends *.mp4 here first
// (assets.run_worker_first); everything else is served exactly as before.
// @ts-ignore `.open-next/worker.js` is generated at build time
import { default as handler } from "./.open-next/worker.js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.endsWith(".mp4") && (request.method === "GET" || request.method === "HEAD")) {
      return serveVideo(request, env);
    }
    return handler.fetch(request, env, ctx);
  },
};

async function serveVideo(request, env) {
  const asset = await env.ASSETS.fetch(new Request(request.url, { method: "GET" }));
  if (!asset.ok) return asset;
  const body = await asset.arrayBuffer();
  const total = body.byteLength;
  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  headers.delete("Content-Encoding");

  const m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") || "");
  if (!m || (m[1] === "" && m[2] === "")) {
    headers.set("Content-Length", String(total));
    return new Response(request.method === "HEAD" ? null : body, { status: 200, headers });
  }
  let start, end;
  if (m[1] === "") { start = Math.max(0, total - Number(m[2])); end = total - 1; }
  else { start = Number(m[1]); end = m[2] === "" ? total - 1 : Math.min(Number(m[2]), total - 1); }
  if (start >= total || start > end) {
    headers.set("Content-Range", `bytes */${total}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${total}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(request.method === "HEAD" ? null : body.slice(start, end + 1), { status: 206, headers });
}

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";
