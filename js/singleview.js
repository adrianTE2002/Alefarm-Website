let quantity = 1;
let cartCount = 0;

const quantityEl = document.getElementById("quantity");
const cartLink = document.querySelector(".cart");

document.getElementById("minus").addEventListener("click", () => {
  quantity = Math.max(1, quantity - 1);
  quantityEl.textContent = quantity;
});

document.getElementById("plus").addEventListener("click", () => {
  quantity++;
  quantityEl.textContent = quantity;
});

function addToCart(amount) {
  cartCount += amount;
  cartLink.textContent = `cart (${cartCount})`;
}

document.getElementById("add-single").addEventListener("click", () => addToCart(quantity));

document.getElementById("add-pack").addEventListener("click", () => {
  const pack = document.getElementById("pack").value;
  if (pack) addToCart(1); // en pakke tæller som én enhed
});
