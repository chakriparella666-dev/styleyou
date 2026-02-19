const express = require("express");
const Razorpay = require("razorpay");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const razorpay = new Razorpay({
  key_id: "rzp_live_S8X4cn0FFuLl30",
  key_secret: "MiEDcDD3YsNrrN74lVqUfSvr",
});

app.post("/create-order", async (req, res) => {
  const options = {
    amount: 199900, // ₹1999 in paise
    currency: "INR",
    receipt: "order_rcptid_11",
  };

  try {
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
