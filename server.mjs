import http from "node:http";

const TARGET = (process.env.REDIRECT_URL || "https://outpost-lemon-nu.vercel.app").replace(/\/+$/, "");
const PORT = Number(process.env.PORT) || 3000;

function buildTargetUrl(rawUrl) {
  const path = typeof rawUrl === "string" && rawUrl.startsWith("/") && !rawUrl.startsWith("//") ? rawUrl : "/";
  try {
    const resolved = new URL(path, TARGET);
    // Ensure path tricks cannot change the destination origin.
    if (resolved.origin !== new URL(TARGET).origin) {
      return `${TARGET}/`;
    }
    return resolved.toString();
  } catch {
    return `${TARGET}/`;
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}

const server = http.createServer((req, res) => {
  if (req.url === "/healthz") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("ok");
    return;
  }

  const location = buildTargetUrl(req.url);
  const safeHref = escapeHtml(location);
  const body = `<!doctype html><meta charset="utf-8"><title>Moved</title><p>Moved permanently to <a href="${safeHref}">${safeHref}</a>.</p>`;

  res.writeHead(301, {
    Location: location,
    "Cache-Control": "public, max-age=3600",
    "Content-Type": "text/html; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
  });

  if (req.method === "HEAD") {
    res.end();
    return;
  }

  res.end(body);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Redirecting all requests to ${TARGET} on port ${PORT}`);
});
