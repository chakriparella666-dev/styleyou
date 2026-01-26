console.log("orders.js loaded");

const token = localStorage.getItem("token");

if (!token) {
  document.getElementById("orders").innerHTML =
    "<p>Please login to view orders</p>";
} else {
  fetch("http://localhost:5000/api/orders/my-orders", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
    .then(res => res.json())
    .then(data => {
      console.log("Orders data:", data);

      const container = document.getElementById("orders");

      if (!Array.isArray(data) || data.length === 0) {
        container.innerHTML = "<p>No orders found</p>";
        return;
      }

      data.forEach(order => {
        const div = document.createElement("div");
        div.innerHTML = `
          <p><b>Order ID:</b> ${order._id}</p>
          <p><b>Total:</b> ₹${order.totalAmount}</p>
          <p><b>Status:</b> ${order.status || "Placed"}</p>
          <hr>
        `;
        container.appendChild(div);
      });
    })
    .catch(err => {
      console.error(err);
      document.getElementById("orders").innerHTML =
        "<p>Error loading orders</p>";
    });
}
