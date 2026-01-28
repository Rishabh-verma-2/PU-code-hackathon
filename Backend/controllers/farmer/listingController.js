const Listing = require("../../models/farmer/Listing");
const Commodity = require("../../models/Commodity.model");
const mongoose = require("mongoose");

const { uploadOnCloudinary } = require("../../utils/cloudinary");

// Get All Active Listings (Public/Buyer)
exports.getAllListings = async (req, res) => {
    try {
        const listings = await Listing.find({ isActive: true })
            .populate('farmer', 'name location isVerified profilePicture') // Minimal farmer details
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: listings.length,
            data: listings
        });
    } catch (error) {
        console.error("Error fetching all listings:", error);
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};

// Create a new listing
exports.createListing = async (req, res) => {
    try {
        const {
            commodity, // Name from dropdown
            variety,
            quantity,
            pricePerUnit,
            location,
            description,
            qualityGrade,
            deliveryRadius,
            unit
        } = req.body;

        if (!commodity) {
            return res.status(400).json({ success: false, message: "Commodity name is required" });
        }

        // Handle Image Uploads
        let imageUrls = [];
        if (req.files && req.files.length > 0) {
            const uploadPromises = req.files.map(file => uploadOnCloudinary(file.path));
            const uploadResults = await Promise.all(uploadPromises);

            // Filter out any failed uploads and get URLs
            imageUrls = uploadResults
                .filter(result => result !== null)
                .map(result => result.secure_url); // Use secure_url

            console.log("Uploaded Image URLs:", imageUrls);
        }

        const newListing = await Listing.create({
            farmer: req.user.id, // Assumes authMiddleware attaches user to req
            commodity,
            variety,
            quantity,
            pricePerUnit,
            unit,
            location,
            description,
            qualityGrade,
            images: imageUrls,
            deliveryRadius
        });

        res.status(201).json({
            success: true,
            data: newListing,
            message: "Listing created successfully"
        });

    } catch (error) {
        console.error("Create listing error:", error);
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};

// Get all listings for the logged-in farmer
exports.getMyListings = async (req, res) => {
    try {
        const listings = await Listing.find({ farmer: req.user.id, isActive: true })
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: listings.length,
            data: listings
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};

// Get single listing by ID
// Get single listing by ID
exports.getListingById = async (req, res) => {
    try {
        console.log(`Fetching listing details for ID: ${req.params.id}`);
        const listing = await Listing.findById(req.params.id)
            .populate('farmer', 'name location isVerified profilePicture mobileNumber farmSize farmType farmLocation crops bankDetails.isVerified kycDetails.isVerified createdAt');

        if (!listing) {
            return res.status(404).json({ success: false, message: "Listing not found" });
        }

        // Removed ownership check to allow buyers to view details

        res.status(200).json({
            success: true,
            data: listing
        });
    } catch (error) {
        console.error("Error in getListingById:", error);
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};

// Update a listing
exports.updateListing = async (req, res) => {
    try {
        let listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({ success: false, message: "Listing not found" });
        }

        // Make sure user owns the listing
        if (listing.farmer.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: "Not authorized to update this listing" });
        }

        // Handle Image Uploads & Merging
        let newImageUrls = [];
        if (req.files && req.files.length > 0) {
            const uploadPromises = req.files.map(file => uploadOnCloudinary(file.path));
            const uploadResults = await Promise.all(uploadPromises);

            newImageUrls = uploadResults
                .filter(result => result !== null)
                .map(result => result.secure_url);
        }

        // Parse existing images from body (FormData sends arrays as multiple fields or singular)
        // If 'images' is passed in body, it represents the images the user wants to KEEP.
        // It might be a string (one image) or array (multiple).
        let currentImages = [];
        if (req.body.images) {
            currentImages = Array.isArray(req.body.images) ? req.body.images : [req.body.images];
        } else {
            // If not provided in body, assume we keep existing ones? Or if strictly PUT, it might mean empty?
            // For safety in this form-data context, let's strictly rely on what's sent.
            // If the frontend sends nothing for 'images', it means remove all old ones?? 
            // Better: If frontend sends 'existingImages' or sends 'images' strings.
            // Let's assume req.body.images contains the list of *old URLs to keep*.
            // If undefined, maybe we shouldn't wipe? 
            // Let's initialize with empty if undefined to support full update semantics, 
            // BUT typical FormData behavior needs care. 
            // Let's use listing.images if req.body.images is undefined/null to prevent accidental wipe, 
            // unless we introduce a specific "clear_images" flag.
            // However, for this implementation: appending new ones to what's sent in 'images' is safest.
            if (req.body.images === undefined) {
                // If not part of form data, keep existing
                currentImages = listing.images;
            }
        }

        // Combine
        const finalImages = [...currentImages, ...newImageUrls];

        // Prepare update data
        const updateData = {
            ...req.body,
            images: finalImages
        };


        listing = await Listing.findByIdAndUpdate(req.params.id, updateData, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: listing,
            message: "Listing updated successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};

// Delete (Soft Delete)
exports.deleteListing = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({ success: false, message: "Listing not found" });
        }

        if (listing.farmer.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: "Not authorized to delete this listing" });
        }

        // Soft delete
        listing.isActive = false;
        listing.status = "sold"; // or just inactive
        await listing.save();

        res.status(200).json({ success: true, message: "Listing removed successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};
