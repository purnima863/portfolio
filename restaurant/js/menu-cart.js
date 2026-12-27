let count = 0;
const badge = document.querySelector(".cart-btn span");
document.querySelectorAll(".menu-card button").forEach(b => b.addEventListener("click", () => {
  badge.textContent = ++count;
  b.textContent = "Added";
  setTimeout(() => b.textContent = "Add", 900);
}));
