console.log("Seed file started...");

const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Category = require("../models/Category.model.js");
const Commodity = require("../models/Commodity.model.js");

dotenv.config();

const seedDatabase = async () => {
    try {
        console.log("Connecting to MongoDB...");
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");

        // Clear old data
        await Category.deleteMany();
        await Commodity.deleteMany();

        // Categories
        const categories = await Category.insertMany([
            { name: "Vegetables" },
            { name: "Fruits" },
            { name: "Grains" },
            { name: "Pulses" },
            { name: "Spices" }
        ]);

        const getCategoryId = (name) =>
            categories.find((c) => c.name === name)._id;

        // Commodities (MORE ADDED)
        await Commodity.insertMany([
            // Vegetables
            { name: "Potato", category: getCategoryId("Vegetables") },
            { name: "Onion", category: getCategoryId("Vegetables") },
            { name: "Tomato", category: getCategoryId("Vegetables") },
            { name: "Brinjal", category: getCategoryId("Vegetables") },
            { name: "Cabbage", category: getCategoryId("Vegetables") },
            { name: "Cauliflower", category: getCategoryId("Vegetables") },
            { name: "Okra", category: getCategoryId("Vegetables") },

            // Fruits
            { name: "Apple", category: getCategoryId("Fruits") },
            { name: "Banana", category: getCategoryId("Fruits") },
            { name: "Mango", category: getCategoryId("Fruits") },
            { name: "Orange", category: getCategoryId("Fruits") },
            { name: "Grapes", category: getCategoryId("Fruits") },
            { name: "Papaya", category: getCategoryId("Fruits") },

            // Grains
            { name: "Wheat", category: getCategoryId("Grains"), unit: "quintal" },
            { name: "Rice", category: getCategoryId("Grains"), unit: "quintal" },
            { name: "Maize", category: getCategoryId("Grains"), unit: "quintal" },
            { name: "Barley", category: getCategoryId("Grains"), unit: "quintal" },

            // Pulses
            { name: "Chana", category: getCategoryId("Pulses") },
            { name: "Toor Dal", category: getCategoryId("Pulses") },
            { name: "Moong Dal", category: getCategoryId("Pulses") },
            { name: "Urad Dal", category: getCategoryId("Pulses") },

            // Spices
            { name: "Turmeric", category: getCategoryId("Spices") },
            { name: "Chilli", category: getCategoryId("Spices") },
            { name: "Coriander", category: getCategoryId("Spices") },
            { name: "Cumin", category: getCategoryId("Spices") }
        ]);

        console.log("Categories & Commodities Seeded Successfully");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDatabase();
