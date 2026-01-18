const axios = require('axios');

exports.getWeather = async (req, res) => {
    try {
        let { location } = req.query;

        // Fallback to user profile location if not provided in query (optional, future proofing)
        // For now, we expect frontend to pass the location string from the profile.
        if (!location) {
            return res.status(400).json({ message: "Location parameter is required" });
        }

        // --- STAGE 1: CLEANING THE LOCATION STRING ---
        // The frontend might send "Chikli(Khorgam) APMC".
        // Geocoding APIs usually hate "APMC" and parentheses.

        let query = location;

        // 1. Remove text inside parentheses (e.g., "(Khorgam)")
        query = query.replace(/\(.*?\)/g, '');

        // 2. Remove specific keywords that confuse geocoders
        const keywordsToRemove = ['APMC', 'Mandi', 'Market', 'Sub Yard', 'Main Yard'];
        keywordsToRemove.forEach(keyword => {
            const regex = new RegExp(keyword, 'gi');
            query = query.replace(regex, '');
        });

        // 3. Take the first part if commas exist (e.g., "Pune, Maharashtra") -> "Pune"
        // (Open Meteo handles "Pune, Maharashtra" okay, but sometimes "Pune" is safer if the full string is messy)
        // However, "Chikli, Buldhana" is better than just "Chikli" if Chikli is common.
        // Let's rely on the cleaned name first. If it fails, maybe split.
        // For now, let's just trim.
        query = query.trim();

        // If the query became empty (e.g. user only entered "APMC"), fallback to original or specific default
        if (!query) query = location;

        console.log(`Weather: Original '${location}' -> Cleaned '${query}'`);

        // --- STAGE 2: GEOCODING ---
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`;
        let geoData;

        try {
            const geoResponse = await axios.get(geoUrl);
            geoData = geoResponse.data;
        } catch (geoError) {
            console.error("Geocoding API Error:", geoError.message);
            return res.status(502).json({ message: "Failed to resolve location coordinates" });
        }

        if (!geoData.results || geoData.results.length === 0) {
            // Retry strategy? Maybe try splitting by comma and taking the last part (District/State)?
            // For now, return error so user knows.
            return res.status(404).json({ message: `Location '${query}' not found. Please update your profile with a mapped City/Town.` });
        }

        const { latitude, longitude, name, admin1, country } = geoData.results[0];
        const resolvedLocation = `${name}, ${admin1 || country}`;

        // --- STAGE 3: WEATHER FETCHING ---
        const weatherUrl = "https://api.open-meteo.com/v1/forecast";
        const params = {
            latitude: latitude,
            longitude: longitude,
            current: "temperature_2m,relative_humidity_2m,weather_code,surface_pressure,wind_speed_10m",
            daily: "weather_code,temperature_2m_max,temperature_2m_min",
            timezone: "auto"
        };

        const weatherResponse = await axios.get(weatherUrl, { params });
        const data = weatherResponse.data;

        // --- STAGE 4: FORMATTING RESPONSE ---
        // Helper to map codes (Running on backend now)
        const getWeatherInfo = (code) => {
            const mapping = {
                0: { icon: "☀️", status: "Clear Sky" },
                1: { icon: "🌤️", status: "Mainly Clear" },
                2: { icon: "⛅", status: "Partly Cloudy" },
                3: { icon: "☁️", status: "Overcast" },
                45: { icon: "🌫️", status: "Fog" },
                48: { icon: "🌫️", status: "Depositing Rime Fog" },
                51: { icon: "🌧️", status: "Light Drizzle" },
                53: { icon: "🌧️", status: "Moderate Drizzle" },
                55: { icon: "🌧️", status: "Dense Drizzle" },
                61: { icon: "🌧️", status: "Slight Rain" },
                63: { icon: "🌧️", status: "Moderate Rain" },
                65: { icon: "🌧️", status: "Heavy Rain" },
                71: { icon: "🌨️", status: "Slight Snow" },
                73: { icon: "🌨️", status: "Moderate Snow" },
                75: { icon: "🌨️", status: "Heavy Snow" },
                77: { icon: "🌨️", status: "Snow Grains" },
                80: { icon: "🌦️", status: "Slight Showers" },
                81: { icon: "🌦️", status: "Moderate Showers" },
                82: { icon: "⛈️", status: "Violent Showers" },
                95: { icon: "⚡", status: "Thunderstorm" },
                96: { icon: "⛈️", status: "Thunderstorm + Hail" },
                99: { icon: "⛈️", status: "Heavy Thunderstorm" },
            };
            return mapping[code] || { icon: "❓", status: "Unknown" };
        };

        const currentInfo = getWeatherInfo(data.current.weather_code);

        const responseData = {
            location: resolvedLocation,
            current: {
                temp: Math.round(data.current.temperature_2m),
                humidity: Math.round(data.current.relative_humidity_2m),
                pressure: Math.round(data.current.surface_pressure),
                windSpeed: Math.round(data.current.wind_speed_10m),
                code: data.current.weather_code,
                icon: currentInfo.icon,
                status: currentInfo.status
            },
            daily: []
        };

        // Format Daily Forecast (Next 7 days)
        if (data.daily && data.daily.time) {
            for (let i = 0; i < Math.min(data.daily.time.length, 7); i++) {
                const date = new Date(data.daily.time[i]);
                const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                const dailyCode = data.daily.weather_code[i];
                const dailyInfo = getWeatherInfo(dailyCode);

                responseData.daily.push({
                    day: dayName,
                    date: data.daily.time[i],
                    tempMax: Math.round(data.daily.temperature_2m_max[i]),
                    tempMin: Math.round(data.daily.temperature_2m_min[i]),
                    code: dailyCode,
                    icon: dailyInfo.icon,
                    status: dailyInfo.status
                });
            }
        }

        res.status(200).json({ success: true, data: responseData });

    } catch (error) {
        console.error("Weather Controller Error:", error);
        res.status(500).json({ message: "Server Error fetching weather" });
    }
};
