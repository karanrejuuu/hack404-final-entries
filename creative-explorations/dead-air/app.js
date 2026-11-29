const currentPath = decodeURIComponent(window.location.pathname || "/");
const sourcePath = document.querySelector("#sourcePath");
if (sourcePath) sourcePath.textContent = currentPath;

const trace = document.querySelector("#signalTrace");
if (trace) {
  let hash = 2166136261;
  for (const character of currentPath) hash = Math.imul(hash ^ character.codePointAt(0), 16777619);
  let state = hash >>> 0;
  const points = [];
  for (let index = 0; index <= 72; index += 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const x = index * (740 / 72);
    const strength = 16 + (state % 83);
    const y = 205 + Math.sin(index * 0.68) * strength;
    points.push(`${index ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  trace.setAttribute("d", points.join(" "));
}

const channels = [
  { name: "Home", href: "/", detail: "The front door is open." },
  { name: "Directory", href: "/places.html", detail: "All live pages are listed here." },
  { name: "Field notes", href: "/journal.html", detail: "A note about finding the way back." },
  { name: "About", href: "/about.html", detail: "A little more about Stillwave." },
];
const slider = document.querySelector("#channel");
const status = document.querySelector("#tunedLine");
const connect = document.querySelector("#connectLink");
function tune() {
  if (!slider || !status || !connect) return;
  const channel = channels[Number(slider.value)] || channels[0];
  slider.setAttribute("aria-valuetext", channel.name);
  status.textContent = `Tuned to ${channel.name}. ${channel.detail}`;
  connect.href = channel.href;
  connect.textContent = `Connect to ${channel.name}`;
}
if (slider) { slider.addEventListener("input", tune); tune(); }
