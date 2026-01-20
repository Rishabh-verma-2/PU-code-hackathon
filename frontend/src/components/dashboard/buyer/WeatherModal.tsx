import { useState, useEffect } from "react";
import { X, CloudSun, Wind, Droplets, Thermometer, Calendar, MapPin, Loader2, Sun, Cloud, CloudRain, CloudLightning, Snowflake, Moon } from "lucide-react";
import { weatherService, WeatherIconType } from "@/services/weatherService";

interface WeatherModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function WeatherModal({ isOpen, onClose }: WeatherModalProps) {
    const [weatherData, setWeatherData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [locationName, setLocationName] = useState("Loading...");

    // Helper to render the correct icon
    const renderWeatherIcon = (iconType: WeatherIconType, className: string = "w-6 h-6") => {
        const props = { className };
        switch (iconType) {
            case 'sun': return <Sun {...props} className={`${className} text-yellow-400`} />;
            case 'moon': return <Moon {...props} className={`${className} text-indigo-300`} />;
            case 'cloud-sun': return <CloudSun {...props} className={`${className} text-yellow-400`} />;
            case 'cloud-moon': return <CloudSun {...props} className={`${className} text-indigo-300`} />; // Lucide doesn't have cloud-moon, re-using CloudSun with night color or could use Cloud
            case 'cloud': return <Cloud {...props} className={`${className} text-gray-400`} />;
            case 'rain': return <CloudRain {...props} className={`${className} text-blue-400`} />;
            case 'cloud-rain': return <CloudRain {...props} className={`${className} text-blue-400`} />;
            case 'cloud-lightning': return <CloudLightning {...props} className={`${className} text-purple-500`} />;
            case 'snowflake': return <Snowflake {...props} className={`${className} text-blue-200`} />;
            case 'fog': return <Wind {...props} className={`${className} text-gray-400`} />;
            default: return <CloudSun {...props} className={`${className} text-gray-400`} />;
        }
    };

    useEffect(() => {
        if (!isOpen) return;

        const fetchWeather = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await weatherService.fetchWeatherForUser();
                setWeatherData({ current: data.current, daily: data.daily });
                setLocationName(data.locationName);
            } catch (err: any) {
                console.error("Weather Error:", err);
                setError(err.message || "Failed to fetch weather data.");
            } finally {
                setLoading(false);
            }
        };

        fetchWeather();
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
            {/* Reduced max-width and internal padding for mobile */}
            <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl scale-100 animate-in zoom-in-95 duration-200 max-h-[65vh] md:max-h-[85vh] flex flex-col">
                {/* Header */}
<<<<<<< HEAD
                <div className="bg-linear-to-br from-blue-500 to-blue-600 p-4 text-white relative">
=======
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 md:p-6 text-white relative flex-shrink-0">
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-3 p-1.5 bg-white/20 hover:bg-white/30 rounded-full transition-colors z-10"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-8">
                            <Loader2 className="w-8 h-8 animate-spin text-white/80 mb-2" />
                            <p className="text-blue-100 text-xs font-medium">Fetching...</p>
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center px-4">
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-2">
                                <span className="text-xl">⚠️</span>
                            </div>
                            <p className="text-white font-bold mb-1">Oops!</p>
                            <p className="text-blue-100 text-xs">{error}</p>
                        </div>
                    ) : (
                        <>
                            <div className="flex flex-col items-center mt-1">
                                <span className="text-blue-100 font-bold mb-2 flex items-center gap-1.5 text-xs bg-white/10 px-3 py-1 rounded-full text-center truncate max-w-[80%]">
                                    <MapPin className="w-3 h-3 flex-shrink-0" /> <span className="truncate">{locationName}</span>
                                </span>
                                <div className="flex items-center justify-center gap-4 my-2">
                                    {/* Main Icon */}
                                    <div className="p-3 bg-white/10 rounded-full backdrop-blur-sm shadow-inner flex-shrink-0">
                                        {renderWeatherIcon(weatherData.current.icon, "w-12 h-12 md:w-16 md:h-16")}
                                    </div>
                                    <div className="text-center">
                                        <h2 className="text-5xl md:text-6xl font-black tracking-tighter">{weatherData.current.temp}°</h2>
                                        <p className="text-sm md:text-lg font-medium text-blue-100">{weatherData.current.status}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Weather Stats - Grid */}
                            <div className="grid grid-cols-3 gap-2 mt-4">
                                <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 flex flex-col items-center hover:bg-white/30 transition-colors">
                                    <Wind className="w-4 h-4 text-blue-100 mb-1" />
                                    <span className="text-xs font-bold">{weatherData.current.windSpeed} <span className="text-[10px] font-normal">km/h</span></span>
                                    <span className="text-[10px] text-blue-200">Wind</span>
                                </div>
                                <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 flex flex-col items-center hover:bg-white/30 transition-colors">
                                    <Droplets className="w-4 h-4 text-blue-100 mb-1" />
                                    <span className="text-xs font-bold">{weatherData.current.humidity}<span className="text-[10px] font-normal">%</span></span>
                                    <span className="text-[10px] text-blue-200">Humidity</span>
                                </div>
                                <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 flex flex-col items-center hover:bg-white/30 transition-colors">
                                    <Thermometer className="w-4 h-4 text-blue-100 mb-1" />
                                    <span className="text-xs font-bold">{weatherData.current.pressure} <span className="text-[10px] font-normal">hPa</span></span>
                                    <span className="text-[10px] text-blue-200">Pressure</span>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Forecast Section */}
                <div className="p-4 bg-white overflow-y-auto custom-scrollbar flex-1 min-h-0">
                    <h3 className="text-gray-900 font-bold mb-3 flex items-center gap-2 text-xs uppercase tracking-wider">
                        <Calendar className="w-3.5 h-3.5 text-blue-500" /> 7-Day Forecast
                    </h3>
                    <div className="space-y-2">
                        {!loading && !error && weatherData?.daily.map((day: any, index: number) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors group">
                                <span className="font-bold text-gray-700 w-12 text-sm">{day.day}</span>
                                <div className="flex items-center gap-3 flex-1 justify-center">
                                    {renderWeatherIcon(day.icon, "w-6 h-6")}
                                    <span className="text-sm font-bold text-gray-600 group-hover:text-blue-600 transition-colors">{day.status}</span>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className="font-black text-gray-900 text-base">{day.tempMax}°</span>
                                    <span className="text-xs text-gray-500">{day.tempMin}°</span>
                                </div>
                            </div>
                        ))}
                        {(loading || error) && !weatherData && (
                            <div className="text-center py-4 text-gray-400 text-xs italic">
                                {loading ? "Loading forecast..." : "Forecast unavailable"}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
