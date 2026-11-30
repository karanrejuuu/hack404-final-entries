const desktop = document.querySelector("#desktop");
const recovery = document.querySelector("#recovery");
const repairButton = document.querySelector("#repair-button");
const repairLabel = document.querySelector("#repair-label");
const statusText = document.querySelector("#recovery-status");
const fileCount = document.querySelector("#file-count");
const modeStatus = document.querySelector("#mode-status");
const title = document.querySelector("#dialog-title");
const copy = document.querySelector("#dialog-copy");
const filePath = document.querySelector("#filepath");
const routes = [...document.querySelectorAll(".route-link")];
let selected = 0;
let running = false;

const requestedPath = window.location.pathname;
let decodedPath = requestedPath;
try { decodedPath = decodeURIComponent(requestedPath); } catch { /* Keep the escaped URL visible as-is. */ }
const pathLabel = requestedPath === "/" || requestedPath.endsWith("/index.html")
  ? "C:\\WEB\\NOPE.HTM"
            : `C:\\WEB${decodedPath.replaceAll("/", "\\").toUpperCase()}`;
filePath.textContent = pathLabel;

function selectRoute(index, focus = false) {
  selected = (index + routes.length) % routes.length;
  routes.forEach((route, i) => route.setAttribute("aria-current", String(i === selected)));
  if (focus) routes[selected].focus();
}

async function recoverIndex() {
  if (running) return;
  running = true;
  repairButton.disabled = true;
  repairLabel.textContent = "Checking disk…";
  desktop.dataset.repaired = "false";
  recovery.dataset.state = "scanning";
  statusText.textContent = "READING DIRECTORY SECTORS…";
  modeStatus.textContent = "Disk drive is working…";
  fileCount.textContent = "0 / 4 FOUND";
  document.querySelector("#progress-fill").style.transform = "scaleX(0)";
  for (let count = 1; count <= routes.length; count += 1) {
    await new Promise((resolve) => window.setTimeout(resolve, 180));
    fileCount.textContent = `${count} / ${routes.length} FOUND`;
    document.querySelector("#progress-fill").style.transform = `scaleX(${count / routes.length})`;
  }
  recovery.dataset.state = "restored";
  desktop.dataset.repaired = "true";
  document.querySelector(".error-icon").setAttribute("aria-label", "Directory recovered");
  title.textContent = "Index repaired. The good pages are still here.";
  copy.textContent = "Four familiar places came back from the disk. Pick one with the arrow keys or a click.";
  statusText.textContent = "INDEX RESTORED: 4 FILES READABLE";
  modeStatus.textContent = "Directory recovered.";
  repairLabel.textContent = "Run check again";
  repairButton.disabled = false;
  running = false;
}

repairButton.addEventListener("click", recoverIndex);
document.querySelector("#back-button").addEventListener("click", () => {
  if (window.history.length > 1) window.history.back();
  else window.location.assign("./");
});

window.addEventListener("keydown", (event) => {
  const target = event.target;
  if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return;
  if (event.key.toLowerCase() === "r" && !event.metaKey && !event.ctrlKey && !event.altKey) {
    event.preventDefault();
    recoverIndex();
  }
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    selectRoute(selected + (event.key === "ArrowDown" ? 1 : -1), true);
  }
});

window.setInterval(() => {
  document.querySelector("#clock").textContent = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  }).format(new Date());
}, 1000);
