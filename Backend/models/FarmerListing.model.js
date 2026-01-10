const mongoose = require("mongoose");

const farmerListingSchema = new mongoose.Schema(
  {
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Farmer",
      required: true
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },

    commodity: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Commodity",
      required: true
    },

    quantity: {
      type: Number,
      required: true
    },

    pricePerUnit: {
      type: Number,
      required: true
    },

    location: {
      type: String,
      required: true
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500
    },

    // ✅ NEW: Quality Grade
    qualityGrade: {
      type: String,
      enum: ["A", "B", "C"],
      required: true
    },

    // ✅ NEW: Images (store URLs)
    images: {
      type: [String], // Cloudinary / S3 URLs
      default: []
    },

    // ✅ NEW: Delivery Radius (in KM)
    deliveryRadius: {
      type: Number,
      default: 0 // 0 = pickup only
    },

    status: {
      type: String,
      enum: ["available", "matched", "sold"],
      default: "available"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("FarmerListing", farmerListingSchema);
