const pathView = document.querySelector("#lostPath");
let requestedPath = window.location.pathname;
try { requestedPath = decodeURIComponent(requestedPath); } catch { /* Keep malformed escapes visible as entered. */ }
if (pathView) pathView.textContent = requestedPath;

const closedStop = document.querySelector("#closedStop");
const stationSecret = document.querySelector("#stationSecret");
if (closedStop && stationSecret) {
  const revealDispatch = () => {
    stationSecret.textContent = "Dispatch 00: A train passed here after the station closed. Its last stop was Home.";
    closedStop.setAttribute("aria-label", "Dispatch found: the last train's stop was Home");
  };
  closedStop.addEventListener("click", revealDispatch);
  closedStop.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); revealDispatch(); }
  });
}

const destinations = [
  { words: ["home", "start", "main"], label: "Home", href: "/", detail: "Return to the main interchange." },
  { words: ["directory", "places", "browse", "room"], label: "Directory", href: "/places.html", detail: "Browse every open destination." },
  { words: ["notes", "journal", "field", "latest"], label: "Field notes", href: "/journal.html", detail: "Read the latest entry." },
  { words: ["about", "wayline", "project"], label: "About", href: "/about.html", detail: "Learn what Wayline is for." },
];

const form = document.querySelector("#routeSearch");
if (form) {
  const input = form.querySelector("input");
  const result = form.querySelector("#searchResult");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value.trim().toLocaleLowerCase();
    const match = destinations.find((destination) => destination.words.some((word) => word.includes(query) || query.includes(word)));
    if (!query) {
      result.textContent = "Enter a place name to find a route.";
      input.focus();
      return;
    }
    if (match) {
      result.replaceChildren();
      const link = document.createElement("a");
      link.href = match.href;
      link.textContent = `${match.label}: ${match.detail}`;
      result.append(link);
    } else {
      result.replaceChildren(document.createTextNode("No matching stop. "));
      const home = document.createElement("a");
      home.href = "/";
      home.textContent = "Return to home.";
      result.append(home);
    }
  });
}
