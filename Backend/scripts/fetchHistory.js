const mongoose = require("mongoose");
const axios = require("axios");
const dotenv = require("dotenv");
const path = require("path");

// Load Environment Variables
dotenv.config({ path: path.join(__dirname, "../.env") });

// Import Model
const HistoricalPrice = require("../models/HistoricalPrice");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");
    } catch (err) {
        console.error("MongoDB Connection Failed", err);
        process.exit(1);
    }
};

const formatDate = (date) => {
    // API expects: DD/MM/YYYY
    const d = new Date(date);
    let day = d.getDate().toString().padStart(2, '0');
    let month = (d.getMonth() + 1).toString().padStart(2, '0');
    let year = d.getFullYear();
    return `${day}/${month}/${year}`;
};

const fetchHistory = async () => {
    await connectDB();

    const apiKey = process.env.DATA_GOV_API_KEY;
    if (!apiKey) {
        console.error("API Key missing in .env");
        process.exit(1);
    }

    const resourceId = "9ef84268-d588-465a-a308-a864a43d0070";
    const LIMIT = 2000; // Max per page

    // Iterate last 365 days
    const today = new Date();
    const DAYS_TO_FETCH = 365;
    const DEMO_LIMIT = 5; // Limiting for demo speed (User can remove this limit for full run)

    console.log(`Starting HISTORY Data Fetch (Target: 'historicalprices' Collection)...`);

    for (let i = 0; i < DAYS_TO_FETCH; i++) {
        if (i >= DEMO_LIMIT) {
            console.log("⚠️ Stopping after 5 days for demo speed. To fetch full year, remove DEMO_LIMIT check in script.");
            break;
        }

        const targetDate = new Date();
        targetDate.setDate(today.getDate() - i);
        const dateStr = formatDate(targetDate);

        console.log(`[${i + 1}/${DAYS_TO_FETCH}] Fetching for date: ${dateStr}...`);

        let offset = 0;
        let hasMore = true;

        while (hasMore) {
            try {
                // Construct URL with Date Filter
                const url = `https://api.data.gov.in/resource/${resourceId}?api-key=${apiKey}&format=json&limit=${LIMIT}&offset=${offset}&filters[arrival_date]=${dateStr}`;

                const response = await axios.get(url);
                const records = response.data.records;

                if (records && records.length > 0) {
                    // Bulk Upsert into HISTORICAL collection
                    const ops = records.map(record => ({
                        updateOne: {
                            filter: {
                                market: record.market,
                                commodity: record.commodity,
                                variety: record.variety,
                                arrival_date: record.arrival_date
                            },
                            update: { $set: record },
                            upsert: true
                        }
                    }));

                    await HistoricalPrice.bulkWrite(ops);
                    console.log(`  > Stored ${records.length} records in HistoricalDB.`);

                    if (records.length < LIMIT) hasMore = false;
                    offset += LIMIT;
                } else {
                    console.log(`  > No data found.`);
                    hasMore = false;
                }
            } catch (err) {
                console.error(`  > Error: ${err.message}`);
                hasMore = false;
            }
        }
    }

    console.log("Historical Data Fetch Complete.");
    process.exit(0);
};

fetchHistory();
