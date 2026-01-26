let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartCountSpan = document.getElementById("cart-count");

if (cartCountSpan) {
  cartCountSpan.innerText = cart.length;
}

document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const product = {
      name: button.dataset.name,
      price: Number(button.dataset.price)
    };

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));

    cartCountSpan.innerText = cart.length;
    alert("Item added to cart 🛒");
    
    function addToCart(name, price, image) {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
  
      cart.push({
          name: name,
          price: price,
          image: image
      });
  
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Item added to cart");
  }
  
    
  });
});
