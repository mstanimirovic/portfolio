const en = {
  h1: "Hi, I'm Mladen Stanimirović",
  intro:
    "I'm originally from Krupanj, near Loznica. I finished high school there, majoring in computer electrotechnics, and that's where I fell in love with programming. I'm now a third-year student at Singidunum University in Novi Sad.",
  about_h: "About me",
  a1: "I program in quite a few languages, but I'm most drawn to low-level ones (C, C++, Rust), because I like to understand what's really going on under the surface. Mostly I work on web projects: fullstack, databases and DevOps.",
  a2: "I like simple things: pixel art games, retro aesthetics and design that is clean and functional. I think today's software is often more complex than it needs to be, and that it would be better if we paid more attention to what we build and relied less on AI.",
  a3: "I won third place at the national programming competition. I built a SCADA system for visualizing water levels in C++ and OpenGL, and learned a lot about graphics programming and C++ along the way.",
  contact_h: "Contact",
  c_p: "Have an idea, or just want to chat? Write to me.",
};
const meta = {
  sr: {
    title: document.title,
    desc: document.querySelector("meta[name=description]").content,
  },
  en: {
    title: "Mladen Stanimirović – Developer",
    desc: "Mladen Stanimirović, third-year student at Singidunum University from Krupanj, Serbia. Web, fullstack, DevOps and low-level programming (C, C++, Rust).",
  },
};
const els = document.querySelectorAll("[data-i18n]");
els.forEach((e) => (e.dataset.sr = e.innerHTML)); // sacuvaj srpski original

function setLang(l) {
  document.documentElement.lang = l;
  els.forEach(
    (e) => (e.innerHTML = l === "en" ? en[e.dataset.i18n] : e.dataset.sr),
  );
  document.title = meta[l].title;
  document.querySelector("meta[name=description]").content = meta[l].desc;
  document
    .querySelectorAll("[data-lang]")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === l));
  try {
    localStorage.setItem("lang", l);
  } catch (e) {}
}
document
  .querySelectorAll("[data-lang]")
  .forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));

let saved = null;
try {
  saved = localStorage.getItem("lang");
} catch (e) {}
const nav = (navigator.language || "").toLowerCase();
const start = saved || (/^(sr|hr|bs|sh)/.test(nav) ? "sr" : "en");
if (start === "en") setLang("en");
document.getElementById("y").textContent = new Date().getFullYear();
