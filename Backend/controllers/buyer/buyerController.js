const User = require("../../models/User");
const Listing = require("../../models/farmer/Listing");

// Toggle Save Seller
exports.toggleSaveSeller = async (req, res) => {
    try {
        const { sellerId } = req.body;
        const buyerId = req.user.id;

        const buyer = await User.findById(buyerId);
        if (!buyer) {
            return res.status(404).json({ success: false, message: "Buyer not found" });
        }

        const isSaved = buyer.savedSellers.includes(sellerId);

        if (isSaved) {
            buyer.savedSellers = buyer.savedSellers.filter(id => id.toString() !== sellerId);
            await buyer.save();
            return res.status(200).json({ success: true, message: "Seller removed from saved list", isSaved: false });
        } else {
            buyer.savedSellers.push(sellerId);
            await buyer.save();
            return res.status(200).json({ success: true, message: "Seller saved successfully", isSaved: true });
        }
    } catch (error) {
        console.error("Toggle Save Seller Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// Get Saved Sellers
exports.getSavedSellers = async (req, res) => {
    try {
        const buyer = await User.findById(req.user.id).populate({
            path: 'savedSellers',
            select: 'name profilePicture location isVerified farmSize farmType farmLocation'
        });

        if (!buyer) {
            return res.status(404).json({ success: false, message: "Buyer not found" });
        }

        res.status(200).json({ success: true, sellers: buyer.savedSellers });
    } catch (error) {
        console.error("Get Saved Sellers Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// Get Seller Profile
exports.getSellerProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const seller = await User.findById(id).select('-password -bankDetails -kycDetails');

        if (!seller || seller.role !== 'farmer') {
            return res.status(404).json({ success: false, message: "Seller not found" });
        }

        // Get active listings for this seller
        const listings = await Listing.find({ farmer: id }).sort({ createdAt: -1 });

        // Check if saved by current user (if logged in)
        let isSaved = false;
        if (req.user) {
            const currentUser = await User.findById(req.user.id);
            if (currentUser && currentUser.savedSellers.includes(id)) {
                isSaved = true;
            }
        }

        res.status(200).json({
            success: true,
            seller,
            listings,
            isSaved
        });
    } catch (error) {
        console.error("Get Seller Profile Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// Get Nearby Sellers (Same State)
exports.getNearbySellers = async (req, res) => {
    try {
        const buyerId = req.user.id;
        const buyer = await User.findById(buyerId);

        if (!buyer) {
            return res.status(404).json({ success: false, message: "Buyer not found" });
        }

        const buyerState = buyer.location?.state?.trim();
        console.log("DEBUG: Buyer State:", buyerState); // Debug Log

        if (!buyerState) {
            return res.status(400).json({ success: false, message: "Please update your location (State) in profile to find nearby sellers." });
        }

        // Find farmers in the same state
        const sellers = await User.find({
            role: 'farmer',
            $or: [
                { 'location.state': { $regex: new RegExp(buyerState, 'i') } },
                { 'farmLocation': { $regex: new RegExp(buyerState, 'i') } }
            ],
            _id: { $ne: buyerId }
        }).select('name profilePicture location isVerified farmSize farmType farmLocation');

        console.log("DEBUG: Found Sellers Count:", sellers.length); // Debug Log
        if (sellers.length === 0) {
            const allFarmers = await User.find({ role: 'farmer' }).select('location.state');
            console.log("DEBUG: All Farmers States Sample:", allFarmers.map(f => f.location?.state));
        }

        res.status(200).json({
            success: true,
            state: buyerState,
            sellers
        });
    } catch (error) {
        console.error("Get Nearby Sellers Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
