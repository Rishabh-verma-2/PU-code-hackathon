const express = require("express");
const router = express.Router();
const { getIncomingOrders, updateOrderStatus, getOrderDetails } = require("../../controllers/farmer/orderController");
const { protect, authorize } = require("../../middlewares/authMiddleware");

router.use(protect);
router.use(authorize("farmer"));

router.route("/received")
    .get(getIncomingOrders);

router.route("/:id/status")
    .patch(updateOrderStatus);

router.route("/:id")
    .get(getOrderDetails);

module.exports = router;
