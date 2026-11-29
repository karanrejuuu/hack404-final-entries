const pathView = document.querySelector("#lostPath");
if (pathView) pathView.textContent = decodeURIComponent(window.location.pathname);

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
