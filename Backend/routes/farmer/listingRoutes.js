const express = require("express");
const router = express.Router();
const { createListing, getMyListings, updateListing, deleteListing, getListingById } = require("../../controllers/farmer/listingController");
const { protect, authorize } = require("../../middlewares/authMiddleware");

// All routes are protected and for farmers only
// Assuming 'protect' adds user to req, and 'authorize' checks role
// 'protect' logic in your codebase might vary (req.user vs req.userData), adjust if needed.

// Using middleware placeholder naming, adjust to your actual middleware file
// From previous context: middleware might be missing or named differently. I will verify.

const { upload } = require("../../middlewares/uploadMiddleware");

router.use(protect);
router.use(authorize("farmer"));

router.route("/")
    .post(upload.array("images", 5), createListing);

router.route("/my-listings")
    .get(getMyListings);

router.route("/:id")
    .get(getListingById)
    .put(upload.array("images", 5), updateListing)
    .delete(deleteListing);

module.exports = router;
