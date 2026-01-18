const express = require("express");
const router = express.Router();
const AuthController = require("../controllers/AuthController");

const { protect } = require("../middlewares/authMiddleware");

router.post("/send-otp", AuthController.sendOtp);
router.post("/verify-otp", AuthController.verifyOtp);
router.post("/register", AuthController.register);
router.post("/login", AuthController.login);
router.get("/me", protect, AuthController.getMe);
router.put("/me", protect, AuthController.updateProfile);
const { upload } = require("../middlewares/uploadMiddleware");
router.post("/upload-profile-picture", protect, upload.single("profilePicture"), AuthController.uploadProfilePicture);

// Route for removing profile picture - uses POST as it triggers an action
router.post("/remove-profile-picture", protect, AuthController.removeProfilePicture);

module.exports = router;
