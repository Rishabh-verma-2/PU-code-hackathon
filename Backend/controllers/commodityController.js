const Commodity = require("../models/Commodity.model");

// Get all commodities
exports.getAllCommodities = async (req, res) => {
    try {
        const commodities = await Commodity.find().sort({ name: 1 });
        res.status(200).json({
            success: true,
            count: commodities.length,
            data: commodities
        });
    } catch (error) {
        console.error("Error fetching commodities:", error);
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};
