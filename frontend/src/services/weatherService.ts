import { fetchWeatherApi } from 'openmeteo';
import { authService } from './authService';

// Helper to map WMO codes to specific icon identifiers
export type WeatherIconType = 'sun' | 'cloud-sun' | 'cloud' | 'rain' | 'cloud-rain' | 'cloud-lightning' | 'snowflake' | 'fog' | 'moon' | 'cloud-moon';

export const getWeatherInfo = (code: number, isDay: number = 1) => {
    // isDay: 1 = Day, 0 = Night

    // Mapping WMO codes to our internal icon identifiers
    const mapping: { [key: number]: { icon: WeatherIconType; status: string } } = {
        0: { icon: isDay ? "sun" : "moon", status: "Clear Sky" },
        1: { icon: isDay ? "cloud-sun" : "cloud-moon", status: "Mainly Clear" },
        2: { icon: isDay ? "cloud-sun" : "cloud-moon", status: "Partly Cloudy" },
        3: { icon: "cloud", status: "Overcast" },
        45: { icon: "fog", status: "Fog" },
        48: { icon: "fog", status: "Depositing Rime Fog" },
        51: { icon: "cloud-rain", status: "Light Drizzle" },
        53: { icon: "cloud-rain", status: "Moderate Drizzle" },
        55: { icon: "cloud-rain", status: "Dense Drizzle" },
        61: { icon: "rain", status: "Slight Rain" },
        63: { icon: "rain", status: "Moderate Rain" },
        65: { icon: "rain", status: "Heavy Rain" },
        71: { icon: "snowflake", status: "Slight Snow" },
        73: { icon: "snowflake", status: "Moderate Snow" },
        75: { icon: "snowflake", status: "Heavy Snow" },
        77: { icon: "snowflake", status: "Snow Grains" },
        80: { icon: "cloud-rain", status: "Slight Showers" },
        81: { icon: "cloud-rain", status: "Moderate Showers" },
        82: { icon: "cloud-lightning", status: "Violent Showers" },
        95: { icon: "cloud-lightning", status: "Thunderstorm" },
        96: { icon: "cloud-lightning", status: "Thunderstorm + Hail" },
        99: { icon: "cloud-lightning", status: "Heavy Thunderstorm" },
    };
    return mapping[code] || { icon: "cloud", status: "Unknown" };
};

export interface WeatherData {
    current: {
        temp: number;
        humidity: number;
        code: number;
        pressure: number;
        windSpeed: number;
        icon: WeatherIconType;
        status: string;
        isDay: number;
    };
    daily: Array<{
        day: string;
        code: number;
        tempMax: number;
        tempMin: number;
        icon: WeatherIconType; // Should effectively always be day icons for forecast, or generic
        status: string;
    }>;
    locationName: string;
}

export const weatherService = {
    fetchWeatherForUser: async (): Promise<WeatherData> => {
        // 1. Get Fresh User Location
        let user = null;
        try {
            const freshUser = await authService.getCurrentUser();
            if (freshUser) {
                user = freshUser;
            } else {
                // Fallback to local storage
                const storedUser = localStorage.getItem("user");
                user = storedUser ? JSON.parse(storedUser) : null;
            }
        } catch (e) {
            console.warn("Failed to fetch fresh user, using local storage", e);
            const storedUser = localStorage.getItem("user");
            user = storedUser ? JSON.parse(storedUser) : null;
        }

        console.log("WeatherService: User Context:", user);

        // Extract location details from user profile
        // Support nested location object from DB model or flat fields
        let state = user?.location?.state || user?.state || "";
        let district = user?.location?.district || user?.district || "";
        const farmLocation = user?.farmLocation || user?.location?.village || user?.city || "";

        // Backup: specific parsing from farmLocation string if state/district missing
        // e.g. "Chikli(Khorgam) APMC, Valsad, Gujarat"
        if (!state || !district) {
            const parts = farmLocation.split(',').map((p: string) => p.trim());
            if (parts.length >= 3) {
                // Assume last part is state, second to last is district/city
                if (!state) state = parts[parts.length - 1];
                if (!district) district = parts[parts.length - 2];
            }
        }

        console.log(`WeatherService: Targeting -> State: ${state}, District: ${district}, FarmLoc: ${farmLocation}`);

        // Parsing strategy:
        // 1. Try to extract specific village from brackets e.g. "Chikli(Khorgam)" -> "Khorgam"
        const bracketMatch = farmLocation.match(/\((.*?)\)/);
        const specificVillage = bracketMatch ? bracketMatch[1] : "";

        // 2. Clean outer location e.g. "Chikli(Khorgam) APMC" -> "Chikli"
        const cleanOuter = farmLocation.split(',')[0]
            .replace(/\(.*?\)/g, "")
            .replace(/\b(APMC|Market|Mandi)\b/gi, "")
            .replace(/[^a-zA-Z\s]/g, " ")
            .trim();

        // Helper to fetch geo data
        const getGeoData = async (q: string) => {
            if (!q.trim()) return null;
            // Use single term query but fetch MORE results to find the right one deep in the list
            const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=20&language=en&format=json`;
            const res = await fetch(url);
            const data = await res.json();
            return data.results || [];
        };

        let geoResult = null;
        let displayLocation = "";

        // Construct search queries (Single terms ONLY)
        const queriesToTry = [];

        // 1. Specific Village
        if (specificVillage) {
            queriesToTry.push({ q: `${specificVillage}, India`, name: specificVillage });
        }

        // 2. Cleaned Outer Name
        if (cleanOuter) {
            queriesToTry.push({ q: `${cleanOuter}, India`, name: cleanOuter });
            // Special handling for Chikli -> Chikhli (common spelling var)
            if (cleanOuter.toLowerCase() === 'chikli') {
                queriesToTry.push({ q: 'Chikhli, India', name: 'Chikhli' });
            }
        }

        // 3. District + State (High Priority for Buyers)
        if (district && state) {
            // Clean parentheses like Vadodara(Baroda) -> Vadodara
            const cleanDistrict = district.replace(/\(.*?\)/g, "").trim();
            const cleanState = state.replace(/\(.*?\)/g, "").trim();
            const query = `${cleanDistrict}, ${cleanState}, India`;
            queriesToTry.push({ q: query, name: `${cleanDistrict}, ${cleanState}` });
        }

        // 4. District Only (Fallback)
        if (district) {
            const cleanDistrict = district.replace(/\(.*?\)/g, "").trim();
            queriesToTry.push({ q: `${cleanDistrict}, India`, name: cleanDistrict });
        }

        // 5. State Only (Last Resort specific search)
        if (state) {
            const cleanState = state.replace(/\(.*?\)/g, "").trim();
            queriesToTry.push({ q: `${cleanState}, India`, name: cleanState });
        }

        // Execute searches
        for (const attempt of queriesToTry) {
            try {
                const results = await getGeoData(attempt.q);

                if (results.length > 0) {
                    let bestMatch = null;

                    // Filter logic: Find one that matches STATE
                    if (state) {
                        // ... (existing filter logic) ...
                        // Re-implement or keep?
                        // I'll copy the existing logic for safety, but simplify if possible.

                        const normalize = (s: string) => s.toLowerCase().replace(/[^a-z]/g, '');
                        const cleanParams = (s: string) => s.replace(/\(.*?\)/g, "").trim();

                        const userState = normalize(cleanParams(state));
                        const userDistrict = district ? normalize(cleanParams(district)) : "";

                        // Priority 1: State AND District match
                        if (userDistrict) {
                            bestMatch = results.find((r: any) => {
                                const rState = normalize(r.admin1 || "");
                                const rDistrict = normalize(r.admin2 || "");
                                return (rState.includes(userState) || userState.includes(rState)) &&
                                    (rDistrict.includes(userDistrict) || userDistrict.includes(rDistrict));
                            });
                        }

                        // Priority 2: State match only
                        if (!bestMatch) {
                            bestMatch = results.find((r: any) => {
                                const rState = normalize(r.admin1 || "");
                                return rState.includes(userState) || userState.includes(rState);
                            });
                        }
                    }

                    if (!bestMatch && !state) {
                        bestMatch = results[0];
                    }

                    // If we found a filtered match (or default match), use it!
                    if (bestMatch) {
                        geoResult = bestMatch;
                        displayLocation = attempt.name;
                        if (bestMatch.admin1) displayLocation += `, ${bestMatch.admin1}`;
                        break;
                    }

                    // If searching for just State, accept the first result if it matches the state loosely
                    const cleanStateCheck = state ? state.replace(/\(.*?\)/g, "").trim() : "";
                    if (!bestMatch && state && attempt.name === cleanStateCheck) {
                        console.log("WeatherService: Using State-only fallback match:", results[0].name);
                        geoResult = results[0];
                        displayLocation = attempt.name;
                        break;
                    }
                }
            } catch (e) {
                console.error("Geo fetch failed for", attempt.q, e);
            }
        }

        // Final Fallback (Relaxed condition)
        if (!geoResult) {
            console.warn("WeatherService: Could not find location for user inputs. Falling back to default.");
            const fallbackQ = "New Delhi";
            const results = await getGeoData(fallbackQ);
            if (results.length > 0) {
                geoResult = results[0];
                displayLocation = "India (Default)";
            }
        }

        if (!geoResult) {
            // If even default fails
            throw new Error(`Could not find location for: ${queriesToTry.map(a => a.name).join(' OR ')}`);
        }

        if (!geoResult) {
            // detailed error message
            const attemptedQueries = queriesToTry.map(a => a.name).join(' OR ');
            throw new Error(`Could not find location for: ${attemptedQueries || "Your Profile"}`);
        }

        const { latitude, longitude } = geoResult;

        // 3. Fetch Weather from Open-Meteo
        // Added 'is_day' to request
        const params = {
            latitude: latitude,
            longitude: longitude,
            current: ["temperature_2m", "relative_humidity_2m", "weather_code", "surface_pressure", "wind_speed_10m", "is_day"],
            daily: ["weather_code", "temperature_2m_max", "temperature_2m_min"],
            timezone: "auto"
        };
        const url = "https://api.open-meteo.com/v1/forecast";
        const responses = await fetchWeatherApi(url, params);

        const response = responses[0];
        const current = response.current()!;
        const daily = response.daily()!;

        // Process Current Weather
        // variables(5) corresponds to 'is_day' (indices match request array order)
        const isDay = current.variables(5)!.value(); // 1 or 0
        const weatherCode = current.variables(2)!.value();

        const currentData = {
            temp: Math.round(current.variables(0)!.value()),
            humidity: Math.round(current.variables(1)!.value()),
            code: weatherCode,
            pressure: Math.round(current.variables(3)!.value()),
            windSpeed: Math.round(current.variables(4)!.value()),
            isDay: isDay,
            ...getWeatherInfo(weatherCode, isDay)
        };

        // Process Daily Forecast
        const dailyData = [];
        const dailyCodes = daily.variables(0)!.valuesArray()!;
        const tempMax = daily.variables(1)!.valuesArray()!;
        const tempMin = daily.variables(2)!.valuesArray()!;

        for (let i = 0; i < 7; i++) {
            const date = new Date((Number(daily.time()) + i * 86400) * 1000);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });

            dailyData.push({
                day: dayName,
                code: dailyCodes[i],
                tempMax: Math.round(tempMax[i]),
                tempMin: Math.round(tempMin[i]),
                // Forecast always uses Day icons
                ...getWeatherInfo(dailyCodes[i], 1)
            });
        }

        return {
            current: currentData,
            daily: dailyData,
            locationName: displayLocation
        };
    }
};
