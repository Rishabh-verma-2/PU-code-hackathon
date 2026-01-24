const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
    recipient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    type: {
        type: String,
        enum: ["ORDER_PLACED", "ORDER_ACCEPTED", "ORDER_REJECTED", "ORDER_SHIPPED", "ORDER_COMPLETED", "ORDER_CANCELLED", "PAYMENT_RECEIVED", "SYSTEM"],
        required: true
    },
    message: {
        type: String,
        required: true,
        trim: true
    },
    relatedId: {
        type: mongoose.Schema.Types.ObjectId,
        // Can be ref to 'Order', 'Transaction', etc. Dynamic ref is tricky in Mongoose without 'onModel', usually just storing ID is enough for simple lookups
    },
    isRead: {
        type: Boolean,
        default: false
    },
    data: {
        type: Object, // Extra payload if needed (e.g. url to redirect)
        default: {}
    }
}, { timestamps: true });

// Index for faster queries
notificationSchema.index({ recipient: 1, createdAt: -1 });

module.exports = mongoose.model("Notification", notificationSchema);
