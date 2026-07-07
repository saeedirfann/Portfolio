const apiLog = document.getElementById("api-log");
const logFrames = [
  "Booting backend services...\nAuth service: ONLINE\nGateway latency: 84ms\nQueue workers: 3 active",
  "Running health checks...\nDB cluster: HEALTHY\nCache server: WARMED\nAlerts: 0 critical",
  "Deploying v1.4 patch...\nRoute map: updated\nWorker sync: complete\nStatus: READY",
];

let frame = 0;
function updateLog() {
  if (!apiLog) return;
  apiLog.textContent = logFrames[frame];
  frame = (frame + 1) % logFrames.length;
}

const focus = document.getElementById("focus-rotate");
const focusLines = [
  "Designing modular API routes",
  "Improving query performance",
  "Building beginner backend templates",
  "Practicing secure auth implementation",
];
let focusIndex = 0;
function rotateFocus() {
  if (!focus) return;
  focus.textContent = focusLines[focusIndex];
  focusIndex = (focusIndex + 1) % focusLines.length;
}

function animateCount(el) {
  const target = Number(el.dataset.count || "0");
  const duration = 1300;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(progress * target).toString();
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

const reveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");

      if (entry.target.id === "architecture") {
        document.querySelectorAll(".count").forEach(animateCount);
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

updateLog();
setInterval(updateLog, 1900);
rotateFocus();
setInterval(rotateFocus, 1700);

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear().toString();
