const mongoose = require("mongoose");

const commoditySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },
    unit: {
      type: String,
      default: "kg" // kg | quintal | ton
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Commodity", commoditySchema);