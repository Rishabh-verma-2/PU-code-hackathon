const mongoose = require("mongoose");

const buyerRequirementSchema = new mongoose.Schema(
    {
        buyerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Buyer",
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

        requiredQuantity: {
            type: Number,
            required: true
        },

        expectedPrice: {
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

        // ✅ NEW: Preferred Quality Grade
        qualityGrade: {
            type: String,
            enum: ["A", "B", "C"]
        },

        status: {
            type: String,
            enum: ["open", "matched", "closed"],
            default: "open"
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("BuyerRequirement", buyerRequirementSchema);
