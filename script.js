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

// Effects
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
}, { passive: true });

// Glow follows the pointer on cards, large project cards tilt
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.setProperty("--x", x + "px");
    card.style.setProperty("--y", y + "px");
    if (!calm && e.pointerType === "mouse" && card.matches(".feature, .mini"))
      card.style.transform = `perspective(900px) rotateY(${(x / r.width - .5) * 6}deg) rotateX(${(.5 - y / r.height) * 6}deg)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
    card.style.setProperty("--x", "-300px");
  });
});

// Moving dots joined by lines
const cv = $("#stars"), ctx = cv.getContext("2d");
let dots = [];
function size() {
  cv.width = innerWidth; cv.height = innerHeight;
  dots = Array.from({ length: Math.min(90, innerWidth / 14 | 0) }, () => ({
    x: Math.random() * cv.width, y: Math.random() * cv.height,
    vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
}
function draw() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  const rgb = document.body.classList.contains("light") ? "79,70,229" : "165,180,252";
  dots.forEach((d, i) => {
    d.x = (d.x + d.vx + cv.width) % cv.width;
    d.y = (d.y + d.vy + cv.height) % cv.height;
    ctx.fillStyle = `rgba(${rgb},.7)`;
    ctx.fillRect(d.x, d.y, 2, 2);
    for (let j = i + 1; j < dots.length; j++) {
      const k = dots[j], dist = Math.hypot(d.x - k.x, d.y - k.y);
      if (dist < 120) {
        ctx.strokeStyle = `rgba(${rgb},${.22 * (1 - dist / 120)})`;
        ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(k.x, k.y); ctx.stroke();
      }
    }
  });
  if (!calm) requestAnimationFrame(draw);
}
size(); draw();
addEventListener("resize", size);
