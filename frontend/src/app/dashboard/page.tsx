
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import StatsCard from "@/components/dashboard/farmer/StatsCard";
import CropPriceRow from "@/components/dashboard/farmer/CropPriceRow";
import PriceTrendModal from "@/components/dashboard/farmer/PriceTrendModal";
import RecentListings from "@/components/dashboard/farmer/RecentListings";
import OrdersSnapshot from "@/components/dashboard/farmer/OrdersSnapshot";
import WeatherModal from "@/components/dashboard/farmer/WeatherModal";
import AIRecommendationModal from "@/components/dashboard/farmer/AIRecommendationModal";

import RecentTransactions from "@/components/dashboard/farmer/RecentTransactions";
import { Sprout, Package, IndianRupee, Truck, TrendingUp, CloudSun, Lightbulb, Moon, Sparkles } from "lucide-react";
import { mandiService, MandiRecord } from "@/services/mandiService";
import { weatherService, WeatherIconType } from "@/services/weatherService";
import { useLanguage } from "@/context/LanguageContext";
import { listingService } from "@/services/listingService";
import { farmerOrderService } from "@/services/farmerOrderService";

export default function DashboardPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const [selectedCrop, setSelectedCrop] = useState<any>(null);
    const [isWeatherModalOpen, setIsWeatherModalOpen] = useState(false);
    const [isAIModalOpen, setIsAIModalOpen] = useState(false);
    const [marketPrices, setMarketPrices] = useState<MandiRecord[]>([]);
    const [currentWeather, setCurrentWeather] = useState<{ temp: number, status: string, icon: WeatherIconType } | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [userName, setUserName] = useState("Farmer");
    const [greeting, setGreeting] = useState("Good Morning");

    // Stats State
    const [activeListingsCount, setActiveListingsCount] = useState<number | string>("-");
    const [newOrdersCount, setNewOrdersCount] = useState<number | string>("-");
    const [transportCount, setTransportCount] = useState<number | string>("-");
    const [earnings, setEarnings] = useState<string>("-");

    // Helper to render weather icon
    const renderWeatherIcon = (iconType: WeatherIconType, className: string = "w-6 h-6") => {
        const props = { className };
        switch (iconType) {
            case 'sun': return <CloudSun {...props} className={`${className} text-yellow-300`} />; // Dashboard uses white text mostly, adjusted colors
            case 'moon': return <Moon {...props} className={`${className} text-indigo-100`} />;
            case 'cloud-sun': return <CloudSun {...props} className={`${className} text-yellow-200`} />;
            case 'cloud-moon': return <CloudSun {...props} className={`${className} text-indigo-100`} />;
            case 'cloud': return <CloudSun {...props} className={`${className} text-gray-200`} />;
            case 'rain': return <CloudSun {...props} className={`${className} text-blue-200`} />; // Fallback icon for simplicity or use specific ones if imported
            default: return <CloudSun {...props} className={`${className} text-white`} />;
        }
    };

    useEffect(() => {
        // Set Greeting based on time
        const hour = new Date().getHours();
        if (hour < 12) setGreeting("Good Morning");
        else if (hour < 18) setGreeting("Good Afternoon");
        else setGreeting("Good Evening");

        // Fetch User Info
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            try {
                const user = JSON.parse(storedUser);
                if (user.role === 'buyer') {
                    router.push('/dashboard/buyer');
                    return;
                }
                setUserName(user.name?.split(' ')[0] || "Farmer");
            } catch (e) {
                console.error("Error parsing user data", e);
            }
        }

        const fetchPrices = async () => {
            // ... existing price fetch logic ...
            try {
                const data = await mandiService.getPrices(5); // Fetch top 5
                if (data.success) {
                    setMarketPrices(data.records);
                }
            } catch (error) {
                console.error("Failed to load dashboard prices", error);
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
                const listingsResponse = await listingService.getMyListings();
                if (listingsResponse.success && Array.isArray(listingsResponse.data)) {
                    const activeCount = listingsResponse.data.filter((l: any) => l.status === 'available').length;
                    setActiveListingsCount(activeCount);
                }

                // Fetch Orders Stats
                const ordersResponse = await farmerOrderService.getIncomingOrders();
                if (ordersResponse.success && Array.isArray(ordersResponse.data)) {
                    // Count 'New' orders
                    const newCount = ordersResponse.data.filter((o: any) => o.status === 'New').length;
                    setNewOrdersCount(newCount);

                    // Count 'Accepted' orders (Transport Requests)
                    const transportReqs = ordersResponse.data.filter((o: any) => o.status === 'Accepted').length;
                    setTransportCount(transportReqs);

                    // Calculate Earnings (Completed Orders)
                    const totalEarnings = ordersResponse.data
                        .filter((o: any) => o.status === 'Completed')
                        .reduce((sum: number, o: any) => sum + (Number(o.payableAmount) || 0), 0);

                    setEarnings(new Intl.NumberFormat('en-IN', {
                        style: 'currency',
                        currency: 'INR',
                        maximumFractionDigits: 0
                    }).format(totalEarnings));
                }
            } catch (error) {
                console.error("Failed to load dashboard stats", error);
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
        <div className="p-4 md:p-6 pb-24 space-y-6">
            <PriceTrendModal
                isOpen={!!selectedCrop}
                onClose={() => setSelectedCrop(null)}
                crop={selectedCrop}
            />

            <WeatherModal
                isOpen={isWeatherModalOpen}
                onClose={() => setIsWeatherModalOpen(false)}
            />

            <AIRecommendationModal
                isOpen={isAIModalOpen}
                onClose={() => setIsAIModalOpen(false)}
            />

            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
                <div className="relative z-10 flex items-center justify-between">
                    <div>
                        <p className="text-green-100 font-medium text-xs mb-0.5">{new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short' })}</p>
                        <h1 className="text-lg md:text-2xl font-bold leading-tight">{t("dashboard.welcome", { name: userName })}</h1>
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
                                    <p className="text-[10px] text-green-50 opacity-90 hidden sm:block whitespace-nowrap">{currentWeather.status}</p>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-2 opacity-80">
                                <CloudSun className="w-6 h-6 animate-pulse" />
                                <div className="text-right">
                                    <p className="text-xs">{t("common.loading")}</p>
                                </div>
                            </div>
                        )}
                    </button>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Link href="/dashboard/listings" className="block transition-transform hover:scale-[1.02]">
                    <StatsCard
                        title={t("dashboard.activeListings")}
                        value={activeListingsCount.toString()}
                        icon={
                            <div className="p-2.5 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg shadow-green-200 text-white">
                                <Sprout className="w-5 h-5" />
                            </div>
                        }
                        trend="+1 this week"
                        trendUp={true}
                    />
                </Link>
                <Link href="/dashboard/orders" className="block transition-transform hover:scale-[1.02]">
                    <StatsCard
                        title={t("dashboard.newOrders")}
                        value={newOrdersCount.toString()}
                        icon={
                            <div className="p-2.5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-200 text-white">
                                <Package className="w-5 h-5" />
                            </div>
                        }
                        trend="Pending Action"
                        trendUp={true}
                    />
                </Link>
                <Link href="/dashboard/payments" className="block transition-transform hover:scale-[1.02]">
                    <StatsCard
                        title={t("dashboard.earnings")}
                        value={earnings}
                        icon={
                            <div className="p-2.5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl shadow-lg shadow-orange-200 text-white">
                                <IndianRupee className="w-5 h-5" />
                            </div>
                        }
                        trend="Lifetime Revenue"
                        trendUp={true}
                    />
                </Link>
                <Link href="/dashboard/transport" className="block transition-transform hover:scale-[1.02]">
                    <StatsCard
                        title={t("dashboard.transportReq")}
                        value={transportCount.toString()}
                        icon={
                            <div className="p-2.5 bg-gradient-to-br from-purple-500 to-fuchsia-600 rounded-xl shadow-lg shadow-purple-200 text-white">
                                <Truck className="w-5 h-5" />
                            </div>
                        }
                        trend="Ready to dispatch"
                        trendUp={false}
                    />
                </Link>
            </div>

            {/* Live Crop Prices Preview */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
                    <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-green-600" /> {t("dashboard.liveMarketRates")}
                    </h2>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsAIModalOpen(true)}
                            className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[10px] sm:text-xs font-bold rounded-lg hover:shadow-md hover:scale-105 transition-all text-nowrap cursor-pointer"
                        >
                            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            {t("dashboard.getAIAdvice")}
                        </button>
                        <Link href="/dashboard/prices" className="text-sm font-bold text-green-600 hover:text-green-700 hover:underline text-nowrap">
                            {t("hero.viewAll")} →
                        </Link>
                    </div>
                </div>

                <div>
                    {marketPrices.length > 0 ? (
                        marketPrices.map((record, index) => (
                            <CropPriceRow
                                key={index}
                                name={record.commodity}
                                price={record.modal_price}
                                trend="stable" // History removed, so trend is static/unknown for now
                                change={0}
                                location={`${record.market}, ${record.district}`}
                                updatedAt={record.arrival_date}
                                onClick={() => handleCropClick({
                                    name: record.commodity,
                                    price: record.modal_price,
                                    trend: 'stable',
                                    location: `${record.market}, ${record.district}`,
                                    state: record.state,
                                    category: record.variety,
                                    updatedAt: record.arrival_date,
                                    unit: 'quintal'
                                })}
                            />
                        ))
                    ) : (
                        <div className="p-8 text-center text-gray-400 text-sm font-medium">
                            {isLoading ? t("dashboard.loadingLivePrices") : t("dashboard.noMarketData")}
                        </div>
                    )}
                </div>
            </div>

            {/* My Listings */}
            <RecentListings />

            {/* Recent Orders */}
            <OrdersSnapshot />

            {/* Recent Transactions */}
            <RecentTransactions limit={3} />

            {/* Recent Activity / Market Highlight */}
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-blue-600">
                    <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 text-sm">{t("dashboard.marketInsight")}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                        {t("dashboard.marketInsightDesc", { mandi: "Honeypur Mandi", percent: "5%" })}
                    </p>
                </div>
            </div>
        </div >
    );
}
