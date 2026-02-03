const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const Menu = require("../models/Menu");





// // temporary menu storage (in memory)
// let menu = [];

// GET all menu items (user side)
router.get("/", async (req, res) => {
  try {
    const menu = await Menu.find();
    res.json(menu);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch menu" });
  }
});


// POST add menu item (admin side)
router.post("/add", authMiddleware, adminMiddleware, async (req, res) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({
      message: "Name and price are required"
    });
  }

  try {
    const newItem = new Menu({
      name,
      price
    });

    await newItem.save();

    res.status(201).json({
      message: "Menu item added successfully ✅",
      item: newItem
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add menu item"
    });
  }
});
// DELETE menu item (admin only)
router.delete(
  "/delete/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const deletedItem = await Menu.findByIdAndDelete(req.params.id);

      if (!deletedItem) {
        return res.status(404).json({
          message: "Menu item not found"
        });
      }

      res.json({
        message: "Menu item deleted successfully ✅"
      });
    } catch (error) {
      res.status(500).json({
        message: "Failed to delete menu item"
      });
    }
  }
);



module.exports = router;
