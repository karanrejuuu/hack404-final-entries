const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = __dirname;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".ico": "image/x-icon" };
const aliases = { "/": "/index.html", "/places": "/places.html", "/journal": "/journal.html", "/about": "/about.html" };
http.createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname); } catch { pathname = "/__invalid_encoded_path__"; }
  pathname = aliases[pathname] || pathname;
  const requested = path.resolve(root, `.${pathname}`);
  if (!requested.startsWith(`${root}${path.sep}`) && requested !== root) { response.writeHead(400).end("Bad request"); return; }
  let file = requested; let status = 200;
  try { if (fs.statSync(file).isDirectory()) file = path.join(file, "index.html"); } catch { file = path.join(root, "404.html"); status = 404; }
  fs.readFile(file, (error, body) => { if (error) { response.writeHead(500).end("Unable to load page"); return; } response.writeHead(status, { "Content-Type": types[path.extname(file)] || "application/octet-stream" }); response.end(body); });
}).listen(Number(process.env.PORT || 4178), "127.0.0.1", () => console.log(`Stillwave at http://127.0.0.1:${process.env.PORT || 4178}`));
