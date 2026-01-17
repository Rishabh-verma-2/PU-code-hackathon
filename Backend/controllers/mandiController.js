const axios = require("axios");
const MandiPrice = require("../models/MandiPrice");

// Helper to fetch data with pagination handling
const fetchAllFromGovAPI = async (apiKey) => {
    let allRecords = [];
    const LIMIT = 1000;
    let offset = 0;
    let hasMore = true;
    const resourceId = "9ef84268-d588-465a-a308-a864a43d0070";

    // Loop to fetch all data (safety break at 10000 records to prevent infinite loops)
    while (hasMore && offset < 10000) {
        try {
            const url = `https://api.data.gov.in/resource/${resourceId}?api-key=${apiKey}&format=json&limit=${LIMIT}&offset=${offset}`;
            console.log(`Fetching offset: ${offset}...`);
            const response = await axios.get(url);

            const records = response.data.records;
            if (records && records.length > 0) {
                allRecords = [...allRecords, ...records];
                offset += LIMIT;
                // If we got fewer than limit, we reached the end
                if (records.length < LIMIT) hasMore = false;
            } else {
                hasMore = false;
            }
        } catch (err) {
            console.error("Error fetching batch:", err.message);
            hasMore = false;
        }
    }
    return allRecords;
};

// 1. SEED DATA (Fetch from API -> Store in DB) -- NOW UPSERTS TO KEEP HISTORY
exports.seedMandiData = async (req, res) => {
    try {
        const apiKey = process.env.DATA_GOV_API_KEY;
        if (!apiKey) throw new Error("API Key missing");

        console.log("Starting Data Seed...");
        const records = await fetchAllFromGovAPI(apiKey);
        console.log(`Fetched ${records.length} records. Upserting into DB...`);

        // Prepare Bulk Ops for Upsert
        // We assume uniqueness based on: State + District + Market + Commodity + Date
        const bulkOps = records.map(record => ({
            updateOne: {
                filter: {
                    state: record.state,
                    district: record.district,
                    market: record.market,
                    commodity: record.commodity,
                    arrival_date: record.arrival_date
                },
                update: { $set: record },
                upsert: true
            }
        }));

        if (bulkOps.length > 0) {
            await MandiPrice.bulkWrite(bulkOps);
        }

        res.status(200).json({
            success: true,
            message: `Successfully processed ${records.length} records. History preserved.`,
            count: records.length
        });
    } catch (error) {
        console.error("Seeding error:", error);
        res.status(500).json({ success: false, message: "Seeding failed", error: error.message });
    }
};

// 2. GET PRICES (Query Local DB)
exports.getMandiPrices = async (req, res) => {
    try {
        const { limit = 20, offset = 0, state, district, mandi, commodity, search } = req.query;

        let query = {};

        // Exact Filters
        if (state && state !== 'All') query.state = state;
        if (district && district !== 'All') query.district = district;
        if (mandi && mandi !== 'All') query.market = mandi;
        if (commodity && commodity !== 'All') query.commodity = commodity;

        // Search (Regex)
        if (search) {
            query.$or = [
                { commodity: { $regex: search, $options: "i" } },
                { market: { $regex: search, $options: "i" } }
            ];
        }

        // Get latest date for "Current Prices" view to avoid mixing old data in main list
        // Alternatively, we just show the latest entry for each market/commodity combo
        // For simplicity V1: Just show all sorted by date desc (User sees latest first)

        const total = await MandiPrice.countDocuments(query);
        const records = await MandiPrice.find(query)
            .sort({ arrival_date: -1 }) // Newest first
            .skip(parseInt(offset))
            .limit(parseInt(limit));

        res.status(200).json({
            success: true,
            count: total,
            updated: Math.floor(Date.now() / 1000), // Current timestamp
            records: records
        });

    } catch (error) {
        console.error("Error fetching Mandi prices:", error.message);
        res.status(500).json({
            success: false,
            message: "Failed to fetch Mandi prices",
            error: error.message
        });
    }
};



// 4. GET FILTER OPTIONS (Efficiently get distinct values)
exports.getFilterOptions = async (req, res) => {
    try {
        const { state, district, mandi, commodity } = req.query;
        // Build base query to support cascading filters
        let query = {};
        if (state && state !== 'All') query.state = state;
        if (district && district !== 'All') query.district = district;
        if (mandi && mandi !== 'All') query.market = mandi;
        if (commodity && commodity !== 'All') query.commodity = commodity;

        const states = await MandiPrice.distinct("state", query);
        const districts = await MandiPrice.distinct("district", query);
        const mandis = await MandiPrice.distinct("market", query);
        const commodities = await MandiPrice.distinct("commodity", query);

        res.status(200).json({
            success: true,
            filters: {
                states: ["All", ...states.sort()],
                districts: ["All", ...districts.sort()],
                mandis: ["All", ...mandis.sort()],
                commodities: ["All", ...commodities.sort()]
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
