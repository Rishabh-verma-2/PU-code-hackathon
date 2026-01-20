const { GoogleGenerativeAI } = require("@google/generative-ai");
const MandiPrice = require("../models/MandiPrice");

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.getGeminiRecommendation = async (req, res) => {
    try {
        // 1. Fetch recent market data (limit to recent 20 for context)
        const recentPrices = await MandiPrice.find().sort({ createdAt: -1 }).limit(20);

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
        console.error("Gemini AI API Error:", error);
        res.status(500).json({
            success: false,
            message: "AI Service unavailable. Check API Key or try again later."
        });
    }
};
