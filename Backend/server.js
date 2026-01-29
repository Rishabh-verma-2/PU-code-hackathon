const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

//Middlewares
app.use(cors());
app.use(express.json());
app.use('/public', express.static('public'));

//Routes
const cartRoutes = require("./routes/buyer/cartRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/mandi", require("./routes/mandiRoutes"));
app.use("/api/listings", require("./routes/farmer/listingRoutes"));
app.use("/api/cart", cartRoutes);
app.use("/api/buyer", require("./routes/buyer/buyerRoutes")); // New Buyer Routes checking in
app.use("/api/orders", require("./routes/farmer/orderRoutes"));
app.use("/api/weather", require("./routes/weatherRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));
app.use("/api/commodities", require("./routes/commodityRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));
app.use("/api/subscriptions", require("./routes/subscriptionRoutes"));
app.use("/api/predictions", require("./routes/predictionRoutes"));

// Cron Job for Auto-Updates (Every 1 Hour)
const cron = require("node-cron");
const { updateMandiData } = require("./controllers/mandiController");

cron.schedule('0 * * * *', async () => {
    console.log(`[${new Date().toISOString()}] 🔄 CRON: Starting scheduled market price update...`);
    try {
        const count = await updateMandiData();
        console.log(`[${new Date().toISOString()}] ✅ CRON: Market prices updated successfully. processed ${count} records.`);
    } catch (error) {
        console.error(`[${new Date().toISOString()}] ❌ CRON: Failed to update market prices.`, error.message);
    }
});

// Run AI Prediction Model Daily at Midnight
cron.schedule('0 0 * * *', () => {
    console.log('Running Daily Price Prediction Model...');
    const { exec } = require('child_process');
    const pythonCommand = process.platform === "win32" ? "python" : "python3";
    exec(`${pythonCommand} ./ML_Engine/forecast.py`, (err, stdout, stderr) => {
        if (err) console.error('Error running prediction model:', err);
        else console.log('Prediction Model Output:', stdout);
    });
});


app.listen(process.env.PORT || 8000, () => {
    console.log(`Server is running on port ${process.env.PORT || 8000}`);
});