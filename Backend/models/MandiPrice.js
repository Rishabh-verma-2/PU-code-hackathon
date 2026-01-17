const mongoose = require("mongoose");

const mandiPriceSchema = new mongoose.Schema(
    {
        state: { type: String, required: true, index: true },
        district: { type: String, required: true, index: true },
        market: { type: String, required: true, index: true },
        commodity: { type: String, required: true, index: true },
        variety: { type: String },
        arrival_date: { type: String },
        min_price: { type: String },
        max_price: { type: String },
        modal_price: { type: String },
        unit: { type: String, default: "Quintal" }
    },
    { timestamps: true }
);

module.exports = mongoose.model("MandiPrice", mandiPriceSchema);
