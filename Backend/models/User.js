const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        role: {
            type: String,
            enum: ["farmer", "buyer"],
            required: true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
        },
        mobileNumber: {
            type: String,
            required: true,
            unique: true,
        },
        location: {
            state: String,
            district: String,
            taluka: String,
            village: String,
        },
        email: {
            type: String,
            unique: true,
            sparse: true,  // allows null for farmers
        },
        password: {
            type: String,
            select: false,  // hidden by default
        },

        //farmer specific fields
        farmLocation: {
            type: String,
        },

        crops: [
            {
                type: String,
            },
        ],

        farmSize: {
            type: String,
        },

        farmType: {
            type: String,
        },

        //buyer specific fields
        companyName: {
            type: String,
        },

        profilePicture: {
            type: String,
            default: "",
        },

        savedSellers: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            }
        ],

        // Verification Details
        bankDetails: {
            accountHolderName: String,
            accountNumber: String,
            ifscCode: String,
            bankName: String,
            isVerified: {
                type: Boolean,
                default: false
            }
        },

        kycDetails: {
            aadharNumber: String,
            panNumber: String,
            isVerified: {
                type: Boolean,
                default: false
            }
        },

        // Global Verified Status (Only true if Bank + KYC are verified)
        isVerified: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("User", userSchema);