let currentPath = window.location.pathname || "/";
try { currentPath = decodeURIComponent(currentPath); } catch { /* Keep malformed escapes visible as entered. */ }

const sourcePath = document.querySelector("#sourcePath");
if (sourcePath) sourcePath.textContent = currentPath;

const channels = [
  { name: "Home", href: "/", frequency: "88.4", detail: "The front door is open." },
  { name: "Directory", href: "/places.html", frequency: "91.7", detail: "All live pages are listed here." },
  { name: "Field notes", href: "/journal.html", frequency: "96.2", detail: "A note about finding the way back." },
  { name: "About", href: "/about.html", frequency: "104.4", detail: "A little more about Stillwave." },
];
const slider = document.querySelector("#channel");
const status = document.querySelector("#tunedLine");
const connect = document.querySelector("#connectLink");
const trace = document.querySelector("#signalTrace");
const meter = document.querySelector(".signal-meter");
const meterText = document.querySelector("#signalStrength");
const secret = document.querySelector("#transmissionSecret");
const scanButton = document.querySelector("#scanButton");
const presetButtons = [...document.querySelectorAll("[data-channel]")];
let scanTimer = 0;
let aboutHeard = false;

let pathSeed = 2166136261;
for (const character of currentPath) pathSeed = Math.imul(pathSeed ^ character.codePointAt(0), 16777619);
pathSeed >>>= 0;

function drawSignal(channelIndex) {
  if (!trace) return;
  let state = (pathSeed ^ Math.imul(channelIndex + 1, 0x45d9f3b)) >>> 0;
  const points = [];
  for (let index = 0; index <= 72; index += 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const x = index * (740 / 72);
    const amplitude = 16 + (state % 83);
    const phase = channelIndex * 0.58;
    const y = 205 + Math.sin(index * 0.68 + phase) * amplitude;
    points.push(`${index ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  trace.setAttribute("d", points.join(" "));
}

function signalLevel(channelIndex) {
  // The broken path gives each visit a stable, quietly different receiver reading.
  return 1 + ((pathSeed >>> (channelIndex * 5)) % 5);
}

function tuneTo(index, source = "manual") {
  const channelIndex = Math.max(0, Math.min(channels.length - 1, Number(index)));
  const channel = channels[channelIndex];
  if (!channel) return;

  if (slider) {
    slider.value = String(channelIndex);
    slider.setAttribute("aria-valuetext", `${channel.name}, ${channel.frequency} megahertz`);
  }
  if (status) status.textContent = `Tuned to ${channel.name} at ${channel.frequency} MHz. ${channel.detail}`;
  if (connect) {
    connect.href = channel.href;
    connect.textContent = `Connect to ${channel.name}`;
  }
  presetButtons.forEach((button, buttonIndex) => button.setAttribute("aria-pressed", String(buttonIndex === channelIndex)));
  drawSignal(channelIndex);

  const level = signalLevel(channelIndex);
  if (meter) meter.setAttribute("aria-label", `Signal strength: ${level} of 5`);
  if (meterText) meterText.textContent = `${level} of 5`;
  meter?.style.setProperty("--signal-level", String(level));
  meter?.querySelectorAll(".meter-bars i").forEach((bar, barIndex) => bar.classList.toggle("is-lit", barIndex < level));

  if (source === "manual") {
    if (channelIndex === 3) aboutHeard = true;
    else if (channelIndex === 0 && aboutHeard && secret) {
      secret.hidden = false;
      secret.textContent = "Last broadcast: the directory light is still on. You can always find your way home.";
      aboutHeard = false;
    } else if (channelIndex !== 0) {
      aboutHeard = false;
    }
  }
}

function stopScan() {
  if (scanTimer) window.clearInterval(scanTimer);
  scanTimer = 0;
  status?.setAttribute("aria-live", "polite");
  if (scanButton) {
    scanButton.setAttribute("aria-pressed", "false");
    scanButton.innerHTML = 'Scan the band <span aria-hidden="true">↗</span>';
  }
}

function startScan() {
  if (scanTimer) {
    stopScan();
    if (status) status.textContent += " Scan stopped.";
    return;
  }
  if (!scanButton) return;
  aboutHeard = false;
  status?.setAttribute("aria-live", "off");
  scanButton.setAttribute("aria-pressed", "true");
  scanButton.textContent = "Stop scanning";
  let count = 0;
  let next = ((Number(slider?.value) || 0) + 1) % channels.length;
  if (status) status.textContent = "Scanning the open band. Activate Stop scanning at any time.";
  scanTimer = window.setInterval(() => {
    tuneTo(next, "scan");
    count += 1;
    next = (next + 1) % channels.length;
    if (count >= channels.length * 2) {
      stopScan();
      if (status) status.textContent = `Scan complete. Tuned to ${channels[(next + channels.length - 1) % channels.length].name}. Choose Connect to open it.`;
    }
  }, 650);
}

if (slider) slider.addEventListener("input", () => {
  stopScan();
  tuneTo(slider.value);
});
presetButtons.forEach((button) => button.addEventListener("click", () => {
  stopScan();
  tuneTo(button.dataset.channel);
}));
scanButton?.addEventListener("click", startScan);

// Start at Home while keeping the incoming address as the first, path-specific trace.
drawSignal(0);
tuneTo(0, "initial");
