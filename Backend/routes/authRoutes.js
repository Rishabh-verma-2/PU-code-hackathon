const express = require("express");
const router = express.Router();
const AuthController = require("../controllers/AuthController");

router.post("/send-otp", AuthController.sendOtp);
router.post("/verify-otp", AuthController.verifyOtp);
router.post("/register", AuthController.register);
router.post("/login", AuthController.login);

module.exports = router;
