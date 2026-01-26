const express = require("express");
const router = express.Router();
const Order = require("../models/order");
const authMiddleware = require("../middleware/auth");

// CREATE ORDER ✅
router.post("/create", authMiddleware, async (req, res) => {
  try {
    const { items, totalAmount } = req.body;

    const order = new Order({
      userId: req.user.id, // 🔥 REQUIRED
      items,
      totalAmount
    });

    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: "Order failed" });
  }
});

// GET USER ORDERS ✅
router.get("/my-orders", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

module.exports = router;
console.log("USER:", req.user.id);
