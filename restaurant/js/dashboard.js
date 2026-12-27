const cart = {};
let email = "guest@demo";
try { email = sessionStorage.getItem("foodieHubCustomerEmail") || email; } catch (e) {}
["customer-email-greeting", "customer-email-profile"].forEach(id => document.getElementById(id).textContent = email);
const box = document.getElementById("cart-items"), checkout = document.getElementById("checkout-button");
function draw(msg) {
  const names = Object.keys(cart);
  box.textContent = names.length ? "" : (msg || "Your cart is empty.");
  let total = 0;
  names.forEach(n => {
    const { price, qty } = cart[n];
    total += price * qty;
    const row = document.createElement("div");
    row.className = "cart-row";
    row.textContent = `${n} x ${qty} = ₹${price * qty}`;
    const b = document.createElement("button");
    b.textContent = "Remove";
    b.onclick = () => { if (--cart[n].qty < 1) delete cart[n]; draw(); };
    row.appendChild(b);
    box.appendChild(row);
  });
  document.getElementById("cart-total").textContent = total;
  checkout.disabled = !names.length;
}
document.querySelectorAll("[data-add-to-cart]").forEach(b => b.onclick = () => {
  const n = b.dataset.name;
  cart[n] = cart[n] || { price: Number(b.dataset.price), qty: 0 };
  cart[n].qty++;
  draw();
});
checkout.onclick = () => {
  Object.keys(cart).forEach(n => delete cart[n]);
  draw("Order placed (demo). Please pay at the counter.");
};
