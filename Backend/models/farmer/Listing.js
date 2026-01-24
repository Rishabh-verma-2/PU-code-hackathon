const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema(
    {
        farmer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // Crop Details
        // Crop Details
        commodity: {
            type: String, // Storing name directly from Mandi DB
            required: true,
            trim: true
        },

        // e.g. "Sharbati", "Basmati", "Lokwan"
        variety: {
            type: String,
            trim: true
        },

        // Quantity & Price
        quantity: {
            type: Number,
            required: true
        },

        pricePerUnit: {
            type: Number,
            required: true
        },

        unit: {
            type: String,
            default: "Quintal", // Quintal = 100KG
            trim: true
        },

        // Listing Details
        location: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            trim: true,
            maxlength: 500
        },

        qualityGrade: {
            type: String,
            enum: ["A", "B", "C"],
            default: "A"
        },

        images: {
            type: [String], // Cloudinary / S3 URLs
            default: []
        },

        // Delivery settings
        deliveryRadius: {
            type: Number,
            default: 0 // 0 = pickup only
        },

        // Status
        status: {
            type: String,
            enum: ["available", "matched", "sold"],
            default: "available"
        },

        isActive: {
            type: Boolean,
            default: true // Soft delete support
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Listing", listingSchema);
