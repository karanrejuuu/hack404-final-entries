const svgNS = "http://www.w3.org/2000/svg";
let requestedPath = window.location.pathname || "/";
try { requestedPath = decodeURIComponent(requestedPath); } catch { /* Keep malformed escapes visible as entered. */ }
const lostPath = document.querySelector("#lostPath");
const posterPath = document.querySelector("#posterPath");
if (lostPath) lostPath.textContent = requestedPath;
if (posterPath) posterPath.textContent = requestedPath.length > 34 ? `${requestedPath.slice(0, 31)}…` : requestedPath;

function hashText(value) {
  let hash = 2166136261;
  for (const character of value) hash = Math.imul(hash ^ character.codePointAt(0), 16777619);
  return hash >>> 0;
}

const artwork = document.querySelector("#posterArtwork");
if (artwork) {
  let seed = hashText(requestedPath);
  const next = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const colors = ["poster-shape", "poster-shape-alt", "poster-shape-ink"];
  for (let index = 0; index < 11; index += 1) {
    const x = 38 + Math.round(next() * 520);
    const y = 320 + Math.round(next() * 330);
    const width = 22 + Math.round(next() * 150);
    const height = 18 + Math.round(next() * 95);
    const shape = document.createElementNS(svgNS, index % 3 === 0 ? "circle" : "rect");
    shape.setAttribute("class", colors[index % colors.length]);
    if (shape.tagName === "circle") {
      shape.setAttribute("cx", String(x)); shape.setAttribute("cy", String(y)); shape.setAttribute("r", String(12 + Math.round(next() * 58)));
    } else {
      shape.setAttribute("x", String(x)); shape.setAttribute("y", String(y)); shape.setAttribute("width", String(width)); shape.setAttribute("height", String(height));
      shape.setAttribute("transform", `rotate(${Math.round(next() * 70 - 35)} ${x} ${y})`);
    }
    artwork.append(shape);
  }
  const trace = document.createElementNS(svgNS, "path");
  const values = Array.from({ length: 12 }, () => 330 + Math.round(next() * 300));
  trace.setAttribute("class", "poster-line");
  trace.setAttribute("d", values.map((y, index) => `${index ? "L" : "M"} ${38 + index * 50} ${y}`).join(" "));
  artwork.append(trace);
}

const printNumber = document.querySelector(".poster-number");
const imprintPal = document.querySelector("#imprintPal");
const imprintNote = document.querySelector("#imprintNote");
if (printNumber && imprintPal && imprintNote) {
  const revealPrinter = () => {
    imprintPal.style.display = "block";
    imprintNote.textContent = "A tiny ink imp signed this misprint. It says: keep the good mistakes.";
    printNumber.setAttribute("aria-label", "Printmaker's mark revealed: keep the good mistakes");
  };
  printNumber.addEventListener("click", revealPrinter);
  printNumber.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); revealPrinter(); }
  });
}

const searchForm = document.querySelector("#pageSearch");
if (searchForm) {
  const searchInput = searchForm.querySelector("input");
  const searchResult = searchForm.querySelector("#searchResult");
  const pages = [
    { names: ["home", "front", "start"], label: "Front page", href: "/" },
    { names: ["open", "pages", "places", "archive", "directory"], label: "Open pages", href: "/places.html" },
    { names: ["about", "press", "story"], label: "About the press", href: "/about.html" },
  ];
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput.value.trim().toLocaleLowerCase();
    const match = pages.find((page) => page.names.some((word) => word.includes(query) || query.includes(word)));
    searchResult.replaceChildren();
    if (!query) { searchResult.textContent = "Type a page name to search."; searchInput.focus(); return; }
    if (match) {
      const link = document.createElement("a"); link.href = match.href; link.textContent = `Open ${match.label}.`; searchResult.append(link);
    } else {
      searchResult.append(document.createTextNode("No match in this small site. "));
      const home = document.createElement("a"); home.href = "/"; home.textContent = "Return home."; searchResult.append(home);
    }
  });
}

const saveButton = document.querySelector("#downloadPrint");
if (saveButton) {
  saveButton.addEventListener("click", () => {
    const poster = document.querySelector("#poster").cloneNode(true);
    const style = document.createElementNS(svgNS, "style");
    const root = getComputedStyle(document.documentElement);
    const paper = root.getPropertyValue("--color-paper-2").trim();
    const ink = root.getPropertyValue("--color-ink").trim();
    const muted = root.getPropertyValue("--color-muted").trim();
    const accent = root.getPropertyValue("--color-accent").trim();
    style.textContent = `.poster-ground{fill:${paper}}.poster-number,.poster-path{fill:${ink}}.poster-rule,.poster-line{stroke:${ink}}.poster-caption,.poster-footer{fill:${muted}}.poster-shape{fill:${accent}}.poster-shape-alt{fill:${root.getPropertyValue("--color-paper").trim()}}.poster-shape-ink{fill:${ink}}.poster-number{font:900 144px Impact,"Arial Narrow",sans-serif}.poster-path{font:700 23px monospace}`;
    poster.insertBefore(style, poster.firstChild);
    const download = document.createElement("a");
    const objectUrl = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(poster)], { type: "image/svg+xml;charset=utf-8" }));
    download.href = objectUrl; download.download = "address-press-404.svg";
    document.body.append(download); download.click(); download.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  });
}
