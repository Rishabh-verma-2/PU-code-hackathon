const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    plan: {
        type: String,
        enum: ["Saathi", "Sahayak", "Unnati"],
        required: true
    },
    billingCycle: {
        type: String,
        enum: ["monthly", "yearly"],
        required: true
    },
    startDate: {
        type: Date,
        required: true,
        default: Date.now
    },
    endDate: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ["active", "expired", "cancelled"],
        default: "active"
    },
    amount: {
        type: Number,
        required: true
    },
    paymentId: {
        type: String, // Mock payment ID
        required: true
    },
    features: [String] // Snapshot of features at time of purchase (optional but good for records)
}, { timestamps: true });

// Index to quickly find active subscriptions for a user
subscriptionSchema.index({ user: 1, status: 1 });

module.exports = mongoose.model("Subscription", subscriptionSchema);
