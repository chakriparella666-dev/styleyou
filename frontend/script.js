let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartCountSpan = document.getElementById("cart-count");

function updateCartCount() {
  if (cartCountSpan) {
    cartCountSpan.innerText = cart.length;
  }
}

updateCartCount();

document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const product = {
      name: button.dataset.name,
      price: Number(button.dataset.price),
      image: button.dataset.image // ✅ Captured correctly
    };

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    showToast(`${product.name} added to cart! 🛒`);
  });
});

function showToast(message) {
  // Create toast element
  const toast = document.createElement("div");
  toast.innerText = message;
  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.right = "20px";
  toast.style.backgroundColor = "#232f3e"; // Amazon dark blue
  toast.style.color = "white";
  toast.style.padding = "12px 24px";
  toast.style.borderRadius = "4px";
  toast.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
  toast.style.zIndex = "1000";
  toast.style.opacity = "0";
  toast.style.transition = "opacity 0.3s ease";

  document.body.appendChild(toast);

  // Animate in
  setTimeout(() => {
    toast.style.opacity = "1";
  }, 100);

  // Remove after 3s
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
