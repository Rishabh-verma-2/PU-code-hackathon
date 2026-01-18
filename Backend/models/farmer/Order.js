const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        buyer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        listing: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Listing",
            required: true
        },

        // Snapshot of Item Details (Important if listing is edited/deleted later)
        commodityName: {
            type: String,
            required: true
        },
        variety: {
            type: String
        },
        quantity: {
            type: Number,
            required: true
        },
        pricePerUnit: {
            type: Number,
            required: true
        },
        totalAmount: {
            type: Number,
            required: true
        },

        // Order Status & Workflow
        status: {
            type: String,
            enum: [
                "New",          // Order placed by buyer
                "Accepted",     // Accepted by farmer
                "Rejected",     // Rejected by farmer
                "In Transit",   // Product shipped
                "Completed",    // Delivered
                "Cancelled"     // Cancelled by buyer/system
            ],
            default: "New"
        },

        // Logistics
        deliveryType: {
            type: String,
            enum: ["Platform Transport", "Self Pickup", "Farmer Delivery"],
            default: "Platform Transport"
        },
        deliveryAddress: {
            type: String,
            trim: true
        },

        // Payment Info
        paymentStatus: {
            type: String,
            enum: ["Pending", "Paid", "Failed", "Refunded"],
            default: "Pending"
        },
        transactionId: {
            type: String,
            trim: true
        },
        paymentMethod: {
            type: String, // e.g., "UPI", "NetBanking", "COD"
            default: "Online"
        }

    },
    { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
