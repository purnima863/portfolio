const $ = s => document.querySelector(s);

// Typing effect
const words = ["Frontend Developer", "BCA Student", "Web Developer"];
let w = 0, c = 0, del = false;
(function type() {
  c += del ? -1 : 1;
  $("#typing").textContent = words[w].slice(0, c);
  let wait = del ? 60 : 110;
  if (!del && c === words[w].length) { del = true; wait = 1500; }
  else if (del && c === 0) { del = false; w = (w + 1) % words.length; }
  setTimeout(type, wait);
})();

// Theme (remembered)
try { if (localStorage.getItem("theme") === "light") document.body.classList.add("light"); } catch (e) {}
$("#themeBtn").onclick = () => {
  const light = document.body.classList.toggle("light");
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
};

// Mobile menu
const nav = $("#nav"), menu = $("#menuBtn");
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.onclick = () => nav.classList.remove("open");

// Scroll animation and active link
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const show = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add("show"); show.unobserve(x.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => show.observe(el));
  const spy = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) nav.querySelectorAll("a").forEach(a =>
      a.classList.toggle("active", a.hash === "#" + x.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section").forEach(s => spy.observe(s));
}
