import { X, CloudSun, Wind, Droplets, Thermometer, Calendar } from "lucide-react";

interface WeatherModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function WeatherModal({ isOpen, onClose }: WeatherModalProps) {
    if (!isOpen) return null;

    const forecast = [
        { day: "Tue", icon: "🌤️", temp: "25°", status: "Sunny" },
        { day: "Wed", icon: "☁️", temp: "22°", status: "Cloudy" },
        { day: "Thu", icon: "🌧️", temp: "20°", status: "Rain" },
        { day: "Fri", icon: "🌤️", temp: "24°", status: "Partly Cloudy" },
        { day: "Sat", icon: "☀️", temp: "27°", status: "Sunny" },
        { day: "Sun", icon: "☀️", temp: "28°", status: "Clear" },
        { day: "Mon", icon: "☁️", temp: "23°", status: "Cloudy" },
    ];

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl scale-100 animate-in zoom-in-95 duration-200 max-h-[85vh] flex flex-col">
                {/* Header */}
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 text-white relative flex-shrink-0">
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-3 p-1.5 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
                    >
                        <X className="w-4 h-4 text-white" />
                    </button>

                    <div className="flex flex-col items-center mt-1">
                        <span className="text-blue-100 font-bold mb-1 flex items-center gap-1.5 text-sm">
                            <MapPinIcon className="w-3.5 h-3.5" /> Honeypur, India
                        </span>
                        <div className="flex items-center justify-center gap-3">
                            <CloudSun className="w-12 h-12 text-yellow-300" />
                            <div className="text-center">
                                <h2 className="text-4xl font-black">24°</h2>
                                <p className="text-sm font-medium text-blue-100">Partly Cloudy</p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Weather Stats - Grid */}
                    <div className="grid grid-cols-3 gap-2 mt-4">
                        <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 flex flex-col items-center">
                            <Wind className="w-4 h-4 text-blue-100 mb-0.5" />
                            <span className="text-xs font-bold">12 km/h</span>
                            <span className="text-[10px] text-blue-200">Wind</span>
                        </div>
                        <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 flex flex-col items-center">
                            <Droplets className="w-4 h-4 text-blue-100 mb-0.5" />
                            <span className="text-xs font-bold">45%</span>
                            <span className="text-[10px] text-blue-200">Humidity</span>
                        </div>
                        <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 flex flex-col items-center">
                            <Thermometer className="w-4 h-4 text-blue-100 mb-0.5" />
                            <span className="text-xs font-bold">1012 hPa</span>
                            <span className="text-[10px] text-blue-200">Pressure</span>
                        </div>
                    </div>
                </div>

                {/* Forecast Section */}
                <div className="p-4 bg-white overflow-y-auto custom-scrollbar">
                    <h3 className="text-gray-900 font-bold mb-3 flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-blue-500" /> 7-Day Forecast
                    </h3>
                    <div className="space-y-2">
                        {forecast.map((day, index) => (
                            <div key={index} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                                <span className="font-bold text-gray-600 w-10 text-sm">{day.day}</span>
                                <div className="flex items-center gap-2 flex-1 justify-center">
                                    <span className="text-lg">{day.icon}</span>
                                    <span className="text-xs font-medium text-gray-500">{day.status}</span>
                                </div>
                                <span className="font-black text-gray-900 text-sm">{day.temp}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function MapPinIcon({ className }: { className?: string }) {
    return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
    )
}
