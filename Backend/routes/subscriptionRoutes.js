const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/authMiddleware");
const { createSubscription, getMySubscription, cancelSubscription } = require("../controllers/subscriptionController");

router.post("/", protect, createSubscription);
router.get("/current", protect, getMySubscription);
router.put("/cancel", protect, cancelSubscription);

module.exports = router;
