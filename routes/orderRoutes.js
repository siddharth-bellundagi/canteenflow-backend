const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const Order = require("../models/Order");



// PLACE ORDER (user)
router.post("/place", async (req, res) => {
  const { items } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({
      message: "Order items are required"
    });
  }

  try {
    // find last order to generate next token
    const lastOrder = await Order.findOne().sort({ token: -1 });
    const nextToken = lastOrder ? lastOrder.token + 1 : 1;

    const newOrder = new Order({
      items,
      token: nextToken
    });

    await newOrder.save();

    res.status(201).json({
      message: "Order placed successfully ✅",
      token: newOrder.token,
      order: newOrder
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to place order"
    });
  }
});

// GET ALL ORDERS (admin)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders"
    });
  }
});


// UPDATE ORDER STATUS (admin only)
router.put("/update-status/:id", authMiddleware, adminMiddleware, async (req, res) => {
  const { status } = req.body;

  const validStatuses = ["Pending", "Preparing", "Ready", "Collected"];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({
      message: "Invalid status value"
    });
  }

  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json({
      message: "Order status updated ✅",
      order
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update order status"
    });
  }
});
// Clear collected order history (Admin only)
router.delete(
  "/clear-history",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      await Order.deleteMany({ status: "Collected" });

      res.json({
        message: "Collected order history cleared successfully"
      });
    } catch (error) {
      res.status(500).json({
        message: "Failed to clear order history"
      });
    }
  }
);



module.exports = router;
