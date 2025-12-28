const fs = require("fs");

const crops = [
    { id: "wheat", base: 2400 },
    { id: "rice", base: 2800 },
    { id: "soybean", base: 4200 },
    { id: "maize", base: 2100 },
    { id: "cotton", base: 6500 },
    { id: "onion", base: 1800 },
    { id: "potato", base: 1600 },
    { id: "tomato", base: 1400 },
    { id: "chilli", base: 5200 },
    { id: "groundnut", base: 5600 },
    { id: "mustard", base: 5000 },
    { id: "bajra", base: 2300 },
    { id: "jowar", base: 2600 },
    { id: "tur", base: 7200 },
    { id: "gram", base: 5500 }
];

const mandis = [
    "indore", "ujjain", "bhopal", "ratlam",
    "nagpur", "nashik", "pune", "aurangabad",
    "jaipur", "kota", "alwar",
    "lucknow", "kanpur", "meerut", "agra"
];

const DAYS = 30; // increase to 60 or 90 if needed
const prices = [];

for (let d = 0; d < DAYS; d++) {
    const date = new Date();
    date.setDate(date.getDate() - d);
    const formattedDate = date.toISOString().split("T")[0];

    crops.forEach(crop => {
        mandis.forEach(mandi => {
            const fluctuation = Math.floor(Math.random() * 300 - 150); // ±150
            const modal = crop.base + fluctuation;
            const min = modal - Math.floor(Math.random() * 120);
            const max = modal + Math.floor(Math.random() * 120);

            prices.push({
                date: formattedDate,
                crop_id: crop.id,
                mandi_id: mandi,
                min_price: min,
                max_price: max,
                modal_price: modal,
                source: "Agmarknet (Simulated)"
            });
        });
    });
}

fs.writeFileSync("prices.json", JSON.stringify(prices, null, 2));
console.log(`✅ Generated ${prices.length} price records`);
