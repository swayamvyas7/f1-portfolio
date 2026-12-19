/* ══ SWAYAM VYAS · F1 PORTFOLIO ══ */

// ── Start lights intro ─────────────────────────────────
const lights = document.getElementById("lights");
const pods = lights.querySelectorAll(".pod");
const caption = lights.querySelector(".lights-caption");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function endIntro() {
  lights.classList.add("done");
  document.body.style.overflow = "";
  setTimeout(() => lights.remove(), 700);
}

if (reducedMotion) {
  endIntro();
} else {
  document.body.style.overflow = "hidden";
  let cancelled = false;
  lights.addEventListener("click", () => { cancelled = true; endIntro(); }, { once: true });

  pods.forEach((pod, i) => {
    setTimeout(() => { if (!cancelled) pod.classList.add("lit"); }, 500 + i * 480);
  });
  // random hold after all five are lit — just like a real start
  const holdMs = 600 + Math.random() * 900;
  setTimeout(() => {
    if (cancelled) return;
    lights.classList.add("out");
    pods.forEach((p) => p.classList.remove("lit"));
    caption.textContent = "IT'S LIGHTS OUT AND AWAY WE GO!";
    setTimeout(() => { if (!cancelled) endIntro(); }, 900);
  }, 500 + 5 * 480 + holdMs);
}

// ── Team switcher (Ferrari / Mercedes) ─────────────────
const savedTeam = localStorage.getItem("team");
if (savedTeam === "ferrari" || savedTeam === "mercedes") {
  document.documentElement.dataset.team = savedTeam;
}
document.querySelectorAll(".team-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.documentElement.dataset.team = btn.dataset.team;
    localStorage.setItem("team", btn.dataset.team);
  });
});

// ── Ticker: duplicate content for a seamless loop ──────
const track = document.getElementById("tickerTrack");
track.innerHTML += track.innerHTML;

// ── Scroll reveal ──────────────────────────────────────
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in-view");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ── Active nav link while scrolling ────────────────────
const navLinks = document.querySelectorAll(".nav a");
const sections = [...navLinks].map((a) => document.querySelector(a.getAttribute("href")));
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((s) => s && sectionObserver.observe(s));

// ── Session clock ──────────────────────────────────────
const clock = document.getElementById("clock");
const sessionStart = performance.now();
setInterval(() => {
  const t = performance.now() - sessionStart;
  const m = Math.floor(t / 60000);
  const s = Math.floor((t % 60000) / 1000);
  const d = Math.floor((t % 1000) / 100);
  clock.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${d}`;
}, 100);

// ── Mobile nav ─────────────────────────────────────────
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");
hamburger.addEventListener("click", () => nav.classList.toggle("open"));
navLinks.forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

// ── Fastest lap toast at the finish line ───────────────
const toast = document.getElementById("fastestLap");
let lapShown = false;
const finishObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting && !lapShown) {
      lapShown = true;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 5000);
    }
  });
});
finishObserver.observe(document.querySelector("footer"));
