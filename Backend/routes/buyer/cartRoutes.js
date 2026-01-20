const express = require("express");
const router = express.Router();
const { protect } = require("../../middlewares/authMiddleware");
const { getCart, addToCart, removeFromCart, clearCart } = require("../../controllers/buyer/cartController");

// Protect all cart routes
router.use(protect);

router.get("/", getCart);
router.post("/add", addToCart);
router.delete("/remove/:itemId", removeFromCart);
router.delete("/clear", clearCart);

module.exports = router;
