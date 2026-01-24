"use client";
import { useState, useEffect } from "react";
import { CloudSun, TrendingUp, ListFilter, Package, Heart, X, Sun, Moon, Cloud, CloudRain, CloudLightning, Snowflake, Wind } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import WeatherModal from "@/components/dashboard/buyer/WeatherModal";
import CropPriceRow from "@/components/dashboard/buyer/CropPriceRow";
import PriceTrendModal from "@/components/dashboard/buyer/PriceTrendModal";
import StatsCard from "@/components/dashboard/buyer/StatsCard";
import AvailableListings from "@/components/dashboard/buyer/AvailableListings";
import RecommendedSection from "@/components/dashboard/buyer/RecommendedSection";
import { mandiService, MandiRecord } from "@/services/mandiService";
import { weatherService, WeatherIconType } from "@/services/weatherService";
import { listingService } from "@/services/listingService";
import { sellerService } from "@/services/sellerService";
import { orderService } from "@/services/orderService";

export default function BuyerDashboardPage() {
    const [isWeatherModalOpen, setIsWeatherModalOpen] = useState(false);
    const [selectedCrop, setSelectedCrop] = useState<any>(null);
    const [showUpdateMessage, setShowUpdateMessage] = useState(true);
    const [marketPrices, setMarketPrices] = useState<MandiRecord[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentWeather, setCurrentWeather] = useState<{ temp: number, status: string, icon: WeatherIconType } | null>(null);
    const [user, setUser] = useState<any>(null);
    const [activeListingsCount, setActiveListingsCount] = useState(0);
    const [newListingsCount, setNewListingsCount] = useState(0);
    const [activeOrdersCount, setActiveOrdersCount] = useState(0);
    const [newOrdersCount, setNewOrdersCount] = useState(0);
    const [savedSellersCount, setSavedSellersCount] = useState(0);
    const router = useRouter();
    const [currentTime, setCurrentTime] = useState<string>("");

    useEffect(() => {
        setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, []);

    // Helper to render weather icon
    const renderWeatherIcon = (iconType: WeatherIconType, className: string = "w-6 h-6") => {
        const props = { className };
        switch (iconType) {
            case 'sun': return <Sun {...props} className={`${className} text-yellow-300`} />;
            case 'moon': return <Moon {...props} className={`${className} text-indigo-100`} />;
            case 'cloud-sun': return <CloudSun {...props} className={`${className} text-yellow-200`} />;
            case 'cloud-moon': return <CloudSun {...props} className={`${className} text-indigo-100`} />;
            case 'cloud': return <Cloud {...props} className={`${className} text-gray-200`} />;
            case 'rain': return <CloudRain {...props} className={`${className} text-blue-200`} />;
            case 'cloud-rain': return <CloudRain {...props} className={`${className} text-blue-200`} />;
            case 'cloud-lightning': return <CloudLightning {...props} className={`${className} text-purple-200`} />;
            case 'snowflake': return <Snowflake {...props} className={`${className} text-white`} />;
            case 'fog': return <Wind {...props} className={`${className} text-gray-300`} />;
            default: return <CloudSun {...props} className={`${className} text-white`} />;
        }
    };

    useEffect(() => {
        // Load User
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        const fetchPrices = async () => {
            try {
                // Fetch top 5 records for the dashboard preview
                const data = await mandiService.getPrices(5);
                if (data.success) {
                    setMarketPrices(data.records);
                }
            } catch (error) {
                console.error("Failed to fetch market prices", error);
            } finally {
                setIsLoading(false);
            }
        };

        const fetchLiveWeather = async () => {
            try {
                const data = await weatherService.fetchWeatherForUser();
                if (data && data.current) {
                    setCurrentWeather({
                        temp: data.current.temp,
                        status: data.current.status,
                        icon: data.current.icon
                    });
                }
            } catch (error) {
                console.warn("Failed to load dashboard weather", error);
            }
        };

        const fetchStats = async () => {
            try {
                // Fetch Listings Stats
                const response = await listingService.getAllListings();
                if (response.success && Array.isArray(response.data)) {
                    setActiveListingsCount(response.data.length);
                    // Calculate listings created in the last 24 hours
                    const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
                    const newCount = response.data.filter((item: any) => new Date(item.createdAt).getTime() > oneDayAgo).length;
                    setNewListingsCount(newCount);
                }
            } catch (error) {
                console.error("Failed to fetch listening stats", error);
            }

            // Fetch Orders Stats
            try {
                const ordersResponse = await orderService.getMyOrders();
                if (ordersResponse.success && Array.isArray(ordersResponse.orders)) {
                    const activeOrders = ordersResponse.orders.filter((order: any) =>
                        ['New', 'Accepted', 'In Transit'].includes(order.status)
                    );
                    setActiveOrdersCount(activeOrders.length);

                    // count orders updated in last 24h
                    const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
                    const newOrders = ordersResponse.orders.filter((order: any) =>
                        new Date(order.updatedAt).getTime() > oneDayAgo
                    ).length;
                    setNewOrdersCount(newOrders);
                }
            } catch (error) {
                console.error("Failed to fetch order stats", error);
            }

            // Fetch Saved Sellers Count
            try {
                const savedResponse = await sellerService.getSavedSellers();
                if (savedResponse.success) {
                    setSavedSellersCount(savedResponse.sellers.length);
                }
            } catch (error) {
                console.warn("Failed to fetch saved sellers count", error);
            }
        };

        fetchPrices();
        fetchLiveWeather();
        fetchStats();
    }, []);

    const handleCropClick = (crop: any) => {
        setSelectedCrop(crop);
    };

    return (
        <div className="p-4 md:p-6 space-y-6">
            <WeatherModal
                isOpen={isWeatherModalOpen}
                onClose={() => setIsWeatherModalOpen(false)}
            />

            <PriceTrendModal
                isOpen={!!selectedCrop}
                onClose={() => setSelectedCrop(null)}
                crop={selectedCrop}
            />

            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
                <div className="relative z-10 flex items-center justify-between">
                    <div>
                        <p className="text-blue-100 font-medium text-xs mb-0.5">{new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short' })}</p>
                        <h1 className="text-lg md:text-2xl font-bold leading-tight">Welcome, {user ? user.name : "Buyer"}!</h1>
                    </div>

                    <button
                        onClick={() => setIsWeatherModalOpen(true)}
                        className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-xl flex-shrink-0 hover:bg-white/30 transition-colors cursor-pointer min-w-[110px] justify-end"
                    >
                        {currentWeather ? (
                            <>
                                {renderWeatherIcon(currentWeather.icon, "w-8 h-8")}
                                <div className="text-right">
                                    <p className="font-bold text-lg leading-none">{currentWeather.temp}°</p>
                                    <p className="text-[10px] text-blue-50 opacity-90 hidden sm:block whitespace-nowrap">{currentWeather.status}</p>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-2 opacity-80">
                                <CloudSun className="w-6 h-6 animate-pulse" />
                                <div className="text-right">
                                    <p className="text-xs">Loading...</p>
                                </div>
                            </div>
                        )}
                    </button>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
            </div>

            {/* Quick Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                    <Link href="/dashboard/buyer/listings">
                        <StatsCard
                            title="Today’s Active Listings"
                            value={activeListingsCount.toString()}
                            icon={<ListFilter className="w-6 h-6" />}
                            trend={`+${newListingsCount} new`}
                            trendUp={true}
                            inlineTrend={true}
                            className="h-full cursor-pointer hover:shadow-md transition-shadow"
                        />
                    </Link>
                </div>
                <Link href="/dashboard/buyer/orders">
                    <StatsCard
                        title="Orders in Progress"
                        value={activeOrdersCount.toString()}
                        icon={<Package className="w-6 h-6" />}
                        trend={newOrdersCount > 0 ? `+${newOrdersCount} updated` : "No updates"}
                        trendUp={newOrdersCount > 0}
                        color="orange"
                        className="h-full cursor-pointer hover:shadow-md transition-shadow"
                    />
                </Link>
                <Link href="/dashboard/buyer/saved-sellers">
                    <StatsCard
                        title="Saved Sellers"
                        value={savedSellersCount.toString()}
                        icon={<Heart className="w-6 h-6" />}
                        // trend removed as requested
                        className="h-full cursor-pointer hover:shadow-md transition-shadow"
                    />
                </Link>
            </div>

            {/* Live Crop Prices Preview */}
            {showUpdateMessage && (
                <div className="flex justify-center animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full flex items-center gap-3 shadow-sm">
                        <span className="flex items-center gap-1.5 text-xs font-medium text-blue-700">
                            🕒 &nbsp;Last price update: {currentTime}
                        </span>
                        <button
                            onClick={() => setShowUpdateMessage(false)}
                            className="p-0.5 hover:bg-blue-100 rounded-full text-blue-400 hover:text-blue-600 transition-colors"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-300">
                <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
                    <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-blue-600" /> Live Market Rates
                    </h2>
                    <Link href="/dashboard/prices?source=buyer" className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline">
                        View All →
                    </Link>
                </div>

                <div>
                    {isLoading ? (
                        <div className="flex justify-center p-8">
                            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    ) : marketPrices.length > 0 ? (
                        marketPrices.map((record, index) => (
                            <CropPriceRow
                                key={index}
                                name={record.commodity}
                                price={record.modal_price}
                                trend="stable" // Default since history is removed
                                change={0}
                                location={`${record.market}, ${record.district}`}
                                updatedAt={record.arrival_date}
                                onClick={() => handleCropClick({
                                    name: record.commodity,
                                    price: record.modal_price,
                                    trend: "stable",
                                    updatedAt: record.arrival_date,
                                    location: `${record.market}, ${record.district}`,
                                    state: record.state,
                                    category: record.variety
                                })}
                            />
                        ))
                    ) : (
                        <div className="p-8 text-center text-gray-400 text-sm">
                            No market data available at the moment.
                        </div>
                    )}
                </div>
            </div>

            {/* Recommended For You */}
            <RecommendedSection />

            {/* Available For You */}
            <AvailableListings />
        </div>
    );
}
