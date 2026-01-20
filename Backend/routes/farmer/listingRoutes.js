const express = require("express");
const router = express.Router();
const { createListing, getMyListings, updateListing, deleteListing, getListingById, getAllListings } = require("../../controllers/farmer/listingController");
const { protect, authorize } = require("../../middlewares/authMiddleware");
const { upload } = require("../../middlewares/uploadMiddleware");

// Base Protection - All routes require login
router.use(protect);

// Public Routes (Accessible to Buyers & Farmers)
router.route("/")
    .get(getAllListings)
    .post(authorize("farmer"), upload.array("images", 5), createListing); // Create is Farmer only

router.route("/my-listings")
    .get(authorize("farmer"), getMyListings); // My Listings is Farmer only

router.route("/:id")
    .get(getListingById) // Viewing details is public (auth required)
    .put(authorize("farmer"), upload.array("images", 5), updateListing) // Edit is Farmer only
    .delete(authorize("farmer"), deleteListing); // Delete is Farmer only

module.exports = router;
