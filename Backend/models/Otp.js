const mongoose = require("mongoose");   

const OtpSchema = new mongoose.Schema(
    {
        mobileNumber: {
            type: String,
            required: true,
            index: true,
        },

        otp: {
            type: String,
            required: true,
        },

        expiresAt: {
            type: Date,
            required: true,
            index: { expires: '10m' },
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Otp", OtpSchema);