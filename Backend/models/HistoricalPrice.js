const mongoose = require("mongoose");

const HistoricalPriceSchema = new mongoose.Schema({
    market: String,
    commodity: String,
    variety: String,
    district: String,
    state: String,
    min_price: Number,
    max_price: Number,
    modal_price: Number,
    arrival_date: String, // format: DD/MM/YYYY
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Index for efficient querying by location/crop and time range
HistoricalPriceSchema.index({ state: 1, district: 1, commodity: 1, arrival_date: -1 });

module.exports = mongoose.model("HistoricalPrice", HistoricalPriceSchema);
