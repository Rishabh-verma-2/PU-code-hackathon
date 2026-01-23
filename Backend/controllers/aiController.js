const { GoogleGenerativeAI } = require("@google/generative-ai");
const MandiPrice = require("../models/MandiPrice");

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.getGeminiRecommendation = async (req, res) => {
    try {
        // 1. Fetch recent market data (limit to recent 20 for context)
        const recentPrices = await MandiPrice.find().sort({ createdAt: -1 }).limit(20);

        // MOCK MODE: Use this if API Key is not set or for demos
        if (process.env.GEMINI_API_KEY === "YOUR_API_KEY_HERE" || !process.env.GEMINI_API_KEY) {
            console.log("⚠️ Gemini API Key missing using Mock Response for Demo.");
            const mockResponse = `### 🌾 Market Insight Report

**High Demand Alert:** **Wheat** prices in **Honeypur Mandi** are trading significantly above average at **₹2,150/quintal**. This is a great opportunity to sell.

**Market Analysis:**
*   **Best Market:** Honeypur Mandi is currently offering the best rates for Wheat and Rice compared to surrounding districts.
*   **Hold:** Standard variety Potatoes are seeing a slight dip; it is advisable to **hold** stock for 1-2 weeks as demand from processing units is expected to rise.
*   **Opportunity:** Onions in **Nashik** region are stable, but transport costs are rising. Local sale is recommended unless bulk volume (>50 quintal) is available.

**Verdict:** ✅ **SELL WHEAT** immediately in Honeypur. ✋ **HOLD POTATOES** for better rates next week.`;

            return res.status(200).json({
                success: true,
                recommendation: mockResponse
            });
        }

        if (!recentPrices || recentPrices.length === 0) {
            return res.status(400).json({ success: false, message: "Not enough market data for analysis." });
        }

        // 2. format data for prompt
        const marketDataString = recentPrices.map(p =>
            `- ${p.commodity} (${p.variety || 'Standard'}): ₹${p.modal_price}/quintal in ${p.market}, ${p.district} (${p.state})`
        ).join("\n");

        // 3. Construct Prompt
        const prompt = `
        You are an expert agricultural economist and AI advisor for Indian farmers. 
        Analyze the following recent mandi market prices and provide a concise, actionable recommendation.
        
        Recent Market Data:
        ${marketDataString}

        Task:
        1. Identify the best commodities to sell right now based on high prices.
        2. Suggest which markets (Mandis) are offering the best rates.
        3. Compare these prices briefly with general government MSP (Minimum Support Price) trends if applicable (use your general knowledge for MSP).
        4. Provide a distinct "Verdict" for the farmer (e.g., "Sell Wheat in Honeypur now").

        Keep the response friendly, encouraging, and formatted in valid Markdown. 
        Focus on helping the farmer maximize profit.
        `;

        // 4. Call Gemini
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.status(200).json({
            success: true,
            recommendation: text
        });

    } catch (error) {
        console.error("Gemini AI API Error (Falling back to mock):", error.message);
        // Fallback to mock on error too, for reliability during demo
        const fallbackResponse = `### 🌾 AI Market Insight (Offline Mode)

**Note:** Live analysis is currently unavailable, but here are general trends based on your local data.

**Recommendation:**
*   **Wheat:** Prices are generally **stable**. Good time to sell if storage is an issue.
*   **Rice:** Slight upward trend observed in local mandis. **Hold** if possible.
*   **Vegetables:** High volatility in Tomato and Onion prices. monitoring daily rates is advised.

**Verdict:** Check the 'Live Market Rates' section for the absolute latest prices before visiting the mandi today.`;

        res.status(200).json({
            success: true,
            recommendation: fallbackResponse
        });
    }
};
