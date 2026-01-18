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