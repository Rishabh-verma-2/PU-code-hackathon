const express = require("express");
const router = express.Router();
const { createListing, getMyListings, updateListing, deleteListing, getListingById, getAllListings } = require("../../controllers/farmer/listingController");
const { protect, authorize } = require("../../middlewares/authMiddleware");
const { upload } = require("../../middlewares/uploadMiddleware");

// Public Routes (Accessible to Buyers & Farmers)
router.route("/")
    .get(getAllListings)
    .post(protect, authorize("farmer"), upload.array("images", 5), createListing); // Create is Farmer only

// Protected Routes
router.route("/my-listings")
    .get(protect, authorize("farmer"), getMyListings); // My Listings is Farmer only

router.route("/:id")
    .get(getListingById) // Viewing details is public
    .put(protect, authorize("farmer"), upload.array("images", 5), updateListing) // Edit is Farmer only
    .delete(protect, authorize("farmer"), deleteListing); // Delete is Farmer only

module.exports = router;
