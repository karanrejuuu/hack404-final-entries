const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const path = require("node:path");

const root = __dirname;
const port = Number(process.env.PORT || 4177);
const routes = new Map([
  ["/", "index.html"],
  ["/index.html", "index.html"],
  ["/about", "about.html"],
  ["/directory", "directory.html"],
  ["/readme", "readme.html"],
  ["/404.html", "404.html"],
  ["/style.css", "style.css"],
  ["/tokens.css", "tokens.css"],
  ["/base.css", "base.css"],
  ["/app.js", "app.js"],
  ["/favicon.svg", "favicon.svg"],
]);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml" };

createServer(async (request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname); }
  catch { pathname = ""; }
  const file = routes.get(pathname);
  const isMissing = !file;
  const target = path.join(root, file || "404.html");
  try {
    const body = await readFile(target);
    response.writeHead(isMissing ? 404 : 200, {
      "Content-Type": types[path.extname(target)] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Cache-Control": "no-cache",
    });
    response.end(body);
  } catch {
    response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("The recovery disk could not be read.");
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Repair Window running at http://127.0.0.1:${port}`);
});
