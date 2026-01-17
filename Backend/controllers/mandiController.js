const axios = require("axios");

exports.getMandiPrices = async (req, res) => {
    try {
        const { limit = 10, offset = 0, state, district, commodity } = req.query;

        const apiKey = process.env.DATA_GOV_API_KEY;
        const resourceId = "9ef84268-d588-465a-a308-a864a43d0070";

        let url = `https://api.data.gov.in/resource/${resourceId}?api-key=${apiKey}&format=json&limit=${limit}&offset=${offset}`;

        // Add filters if provided (Note: data.gov.in filtering syntax might vary, 
        // usually it supports filters like filters[state]=Punjab)
        // For now, let's append them as standard query params which the wrapper or API might support
        // or we filter after fetching (though server-side filtering is better if API supports it).
        // Based on standard OGD platform, it often supports filters[field]=value

        if (state) url += `&filters[state]=${state}`;
        if (district) url += `&filters[district]=${district}`;
        if (commodity) url += `&filters[commodity]=${commodity}`;

        const response = await axios.get(url);

        // Return the records
        res.status(200).json({
            success: true,
            count: response.data.count, // Total records matching query
            updated: response.data.updated,
            records: response.data.records
        });

    } catch (error) {
        console.error("Error fetching Mandi prices:", error.message);
        res.status(500).json({
            success: false,
            message: "Failed to fetch Mandi prices",
            error: error.message
        });
    }
};
