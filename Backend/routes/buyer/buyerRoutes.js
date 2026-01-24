const express = require("express");
const router = express.Router();
const { protect } = require("../../middlewares/authMiddleware");
const buyerController = require("../../controllers/buyer/buyerController");
const orderController = require("../../controllers/buyer/orderController"); // Import
const cartRoutes = require("./cartRoutes"); // Import cart routes

// Cart Routes (delegated)
router.use("/cart", cartRoutes);

// Order Routes
router.post("/orders/create", protect, orderController.createOrder);
router.post("/orders/:id/confirm", protect, orderController.confirmOrder);
router.get("/orders", protect, orderController.getMyOrders);
router.get("/orders/:id", protect, orderController.getOrderById);

// Seller Interaction Routes
router.post("/save-seller", protect, buyerController.toggleSaveSeller);
router.get("/saved-sellers", protect, buyerController.getSavedSellers);
router.get("/seller/:id", protect, buyerController.getSellerProfile); // Protect to allow checking saved status correctly
router.get("/nearby-sellers", protect, buyerController.getNearbySellers);

module.exports = router;
