const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml" };
const aliases = { "/": "/index.html", "/places": "/places.html", "/journal": "/journal.html", "/about": "/about.html" };
const server = http.createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname); }
  catch { pathname = "/__invalid_encoded_path__"; }
  pathname = aliases[pathname] || pathname;
  const requested = path.resolve(root, `.${pathname}`);
  if (!requested.startsWith(`${root}${path.sep}`) && requested !== root) {
    response.writeHead(400).end("Bad request");
    return;
  }
  let status = 200;
  let file = requested;
  try { if (fs.statSync(file).isDirectory()) file = path.join(file, "index.html"); }
  catch { status = 404; file = path.join(root, "404.html"); }
  fs.readFile(file, (error, body) => {
    if (error) { response.writeHead(500).end("Unable to load page"); return; }
    response.writeHead(status, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
    response.end(body);
  });
});
const port = Number(process.env.PORT || 4176);
server.listen(port, "127.0.0.1", () => console.log(`Wayline at http://127.0.0.1:${port}`));
