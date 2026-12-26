// plain script (not a module) so index.html also works when double-clicked
(function () {
"use strict";

function initLoader() {
  const loader = document.getElementById("loader");
  if (!loader) return;

  const hideLoader = () => loader.classList.add("hide");

  if (document.readyState === "complete") {
    hideLoader();
    return;
  }

  window.addEventListener("load", hideLoader, { once: true });
  // safety net: never leave the loader up, even if an asset hangs
  setTimeout(hideLoader, 3000);
}

function initTheme(){
  const btn=document.getElementById("theme-toggle");
  if (!btn) return;
  const body=document.body;

  // localStorage can throw in some browser modes, don't let it kill the toggle
  let saved=null;
  try { saved=localStorage.getItem("theme"); } catch (e) { /* private mode etc. */ }
  if (saved==="light") body.classList.add("light");

  const updateIcon=()=>{
    const light=body.classList.contains("light");
    btn.textContent=light?"☀️":"🌙";
    btn.setAttribute("aria-pressed", String(light));
  };
  updateIcon();

  btn.addEventListener("click",()=>{
    body.classList.toggle("light");
    try {
      localStorage.setItem("theme",body.classList.contains("light")?"light":"dark");
    } catch (e) { /* theme just won't stick next visit */ }
    updateIcon();
  });
}

// Rotating line under my name. Keep these honest — only stuff
// that is actually on this page.
const roles = [
  "Creative Developer",
  "I build games and interactive web things",
  "JavaScript, Python, Canvas, WebGL",
  "Bioinformatics background",
  "M.S. Information Technology Management, 2026",
];

let current = 0;
let intervalId = null;

function rotateRole() {
  const text = document.getElementById("role-text");
  if (!text) return;

  current = (current + 1) % roles.length;

  text.animate([
    { opacity: 0, transform: "translateY(20px)" },
    { opacity: 1, transform: "translateY(0)" }
  ], { duration: 500, fill: "forwards" });

  text.textContent = roles[current];
}

function initRoles() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // don't rotate right away, let "Creative Developer" sit for a bit
  intervalId = setInterval(rotateRole, 2800);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearInterval(intervalId);
      intervalId = null;
    } else if (!intervalId) {
      intervalId = setInterval(rotateRole, 2800);
    }
  });
}

function initCursor(){
  const cursor=document.getElementById("cursor");
  const ring=document.getElementById("cursor-ring");
  if (!cursor||!ring) return;
  document.body.classList.add("has-custom-cursor");
  let mouseX=0,mouseY=0,ringX=0,ringY=0,rafId=null;

  function animateRing(){
    ringX+=(mouseX-ringX)*0.15;
    ringY+=(mouseY-ringY)*0.15;
    ring.style.transform=`translate(${ringX}px,${ringY}px) translate(-50%,-50%)`;
    rafId=requestAnimationFrame(animateRing);
  }
  rafId=requestAnimationFrame(animateRing);

  const hoverTargets="a, button, .card, .btn, input, textarea, [role='button']";

  document.addEventListener("mousemove",(e)=>{
    mouseX=e.clientX;
    mouseY=e.clientY;
    cursor.style.transform=`translate(${mouseX}px,${mouseY}px) translate(-50%,-50%)`;
  });

  document.addEventListener("mouseover",(e)=>{
    if (e.target.closest && e.target.closest(hoverTargets)){
      ring.classList.add("cursor-hover");
      cursor.classList.add("cursor-hover");
    }
    if (e.target.closest && e.target.closest(".terminal")){
      ring.classList.add("cursor-invert");
      cursor.classList.add("cursor-invert");
    }
  });

  document.addEventListener("mouseout",(e)=>{
    if (e.target.closest && e.target.closest(hoverTargets)){
      ring.classList.remove("cursor-hover");
      cursor.classList.remove("cursor-hover");
    }
    if (e.target.closest && e.target.closest(".terminal")){
      ring.classList.remove("cursor-invert");
      cursor.classList.remove("cursor-invert");
    }
  });

  document.addEventListener("mouseleave",()=>{
    cursor.style.opacity="0";
    ring.style.opacity="0";
  });

  document.addEventListener("mouseenter",()=>{
    cursor.style.opacity="1";
    ring.style.opacity="1";
  });

  document.addEventListener("touchstart",()=>{
    cursor.style.opacity="0";
    ring.style.opacity="0";
  },{passive:true});

  const mql=window.matchMedia("(prefers-reduced-motion: reduce)");
  const handleReducedMotion=(e)=>{
    if (e.matches&&rafId){
      cancelAnimationFrame(rafId);
      rafId=null;
    }else if(!e.matches&&!rafId){
      rafId=requestAnimationFrame(animateRing);
    }
  };
  mql.addEventListener?mql.addEventListener("change",handleReducedMotion):mql.addListener(handleReducedMotion);
}

// Drives the .nav-spotlight glow that follows the actual cursor position
// as it moves across the navbar (see .nav-spotlight in components.css).
function initNavGlow() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const header = document.querySelector(".header");
  if (!header) return;

  header.addEventListener("mousemove", (e) => {
    const rect = header.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    header.style.setProperty("--mx", `${x}%`);
    header.style.setProperty("--my", `${y}%`);
  });
}

initLoader();
initTheme();
initRoles();
initCursor();
initNavGlow();
})();
