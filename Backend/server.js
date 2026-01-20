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

//Routes
app.use("/api/auth", authRoutes);
app.use("/api/mandi", require("./routes/mandiRoutes"));
app.use("/api/listings", require("./routes/farmer/listingRoutes"));
app.use("/api/orders", require("./routes/farmer/orderRoutes"));
app.use("/api/weather", require("./routes/weatherRoutes"));
<<<<<<< HEAD
app.use("/api/ai", require("./routes/aiRoutes"));
=======
app.use("/api/commodities", require("./routes/commodityRoutes"));
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4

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


app.listen(process.env.PORT || 8000, () => {
    console.log(`Server is running on port ${process.env.PORT || 8000}`);
});