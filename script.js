const en = {
  h1: "Hi, I'm Mladen Stanimirović 👾",
  intro: "I'm from Krupanj, near Loznica. I finished high school there, majoring in computer electrotechnics, which is where I got into programming. I'm now a third-year student at Singidunum University in Novi Sad.",
  about_h: "About me",
  a1: "I code in a lot of languages, but I find low-level ones (C, C++, Rust) the most interesting because I like to understand what happens under the surface. Mostly I work on web projects: fullstack, databases and DevOps.",
  a2: "I like simple things, pixel art games, retro aesthetics and design that is clean and functional. I think software today is needlessly complex, and that a lot of it could be better if people paid more attention to what they build and relied less on AI.",
  a3: "I won 3rd place at the national programming competition. I built a SCADA system in C++ and OpenGL that visualizes water levels, and learned a lot about graphics programming and C++ along the way.",
  contact_h: "Contact"
};
const meta = {
  sr: { title: document.title, desc: document.querySelector('meta[name=description]').content },
  en: { title: "Mladen Stanimirović – Developer",
        desc: "Mladen Stanimirović, third-year student at Singidunum University from Krupanj, Serbia. Web, fullstack, DevOps and low-level programming (C, C++, Rust)." }
};
const els = document.querySelectorAll('[data-i18n]');
els.forEach(e => e.dataset.sr = e.innerHTML);   // sacuvaj srpski original

function setLang(l) {
  document.documentElement.lang = l;
  els.forEach(e => e.innerHTML = l === 'en' ? en[e.dataset.i18n] : e.dataset.sr);
  document.title = meta[l].title;
  document.querySelector('meta[name=description]').content = meta[l].desc;
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  try { localStorage.setItem('lang', l); } catch (e) {}
}
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));

let saved = null;
try { saved = localStorage.getItem('lang'); } catch (e) {}
const nav = (navigator.language || '').toLowerCase();
const start = saved || (/^(sr|hr|bs|sh)/.test(nav) ? 'sr' : 'en');
if (start === 'en') setLang('en');
document.getElementById('y').textContent = new Date().getFullYear();
