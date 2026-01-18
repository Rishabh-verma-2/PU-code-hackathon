const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("../models/User");
const Listing = require("../models/farmer/Listing");
const Order = require("../models/farmer/Order");
const Otp = require("../models/Otp");

dotenv.config();

const resetDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");

        await User.deleteMany({});
        console.log("✅ Users deleted");

        await Listing.deleteMany({});
        console.log("✅ Listings deleted");

        await Order.deleteMany({});
        console.log("✅ Orders deleted");

        await Otp.deleteMany({});
        console.log("✅ OTPs deleted");

        console.log("🎉 Database Cleaned Successfully");
        process.exit();
    } catch (error) {
        console.error("Error resetting DB:", error);
        process.exit(1);
    }
};

resetDb();
