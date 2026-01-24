const mongoose = require('mongoose');

const uri = "mongodb+srv://rishabhverma2626_db_user:vlbZze8ZO5Eg9Fsw@cluster0.rplwbep.mongodb.net/?appName=Cluster0";

const listingSchema = new mongoose.Schema({
    isActive: Boolean,
    commodity: String
}, { strict: false });

const Listing = mongoose.model('Listing', listingSchema);

const userSchema = new mongoose.Schema({
    name: String,
    role: String
}, { strict: false });
const User = mongoose.model('User', userSchema);

async function check() {
    try {
        await mongoose.connect(uri);
        console.log("Connected to DB");

        const listingCount = await Listing.countDocuments({});
        console.log(`Total Listings: ${listingCount}`);

        const activeCount = await Listing.countDocuments({ isActive: true });
        console.log(`Active Listings: ${activeCount}`);

        const allListings = await Listing.find({});
        console.log("Listings Data:", JSON.stringify(allListings, null, 2));

        const farmers = await User.countDocuments({ role: 'farmer' });
        console.log(`Total Farmers: ${farmers}`);

    } catch (e) {
        console.error(e);
    } finally {
        await mongoose.disconnect();
    }
}

check();
