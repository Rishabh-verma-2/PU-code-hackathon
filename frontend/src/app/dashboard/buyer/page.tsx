
"use client";
import { useState } from "react";
import { CloudSun, TrendingUp, ListFilter, Package, Heart, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import WeatherModal from "@/components/dashboard/buyer/WeatherModal";
import CropPriceRow from "@/components/dashboard/buyer/CropPriceRow";
import PriceTrendModal from "@/components/dashboard/buyer/PriceTrendModal";
import StatsCard from "@/components/dashboard/buyer/StatsCard";
import AvailableListings from "@/components/dashboard/buyer/AvailableListings";
import RecommendedSection from "@/components/dashboard/buyer/RecommendedSection";

export default function BuyerDashboardPage() {
    const [isWeatherModalOpen, setIsWeatherModalOpen] = useState(false);
    const [selectedCrop, setSelectedCrop] = useState<any>(null);
    const [showUpdateMessage, setShowUpdateMessage] = useState(true);
    const router = useRouter();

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
                        <p className="text-blue-100 font-medium text-xs mb-0.5">Monday, 12th Jan</p>
                        <h1 className="text-lg md:text-2xl font-bold leading-tight">Welcome, FreshMart Retail!</h1>
                    </div>

                    <button
                        onClick={() => setIsWeatherModalOpen(true)}
                        className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-xl flex-shrink-0 hover:bg-white/30 transition-colors cursor-pointer"
                    >
                        <CloudSun className="w-6 h-6 text-white" />
                        <div className="text-right">
                            <p className="font-bold text-sm leading-none">28°C</p>
                            <p className="text-[10px] text-blue-50 opacity-90 hidden sm:block">Sunny</p>
                        </div>
                    </button>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
            </div>

            {/* Quick Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                    <StatsCard
                        title="Today’s Active Listings"
                        value="124"
                        icon={<ListFilter className="w-6 h-6" />}
                        trend="+12 new"
                        trendUp={true}
                        inlineTrend={true}
                        onClick={() => router.push('/dashboard/buyer/listings')}
                    />
                </div>
                <StatsCard
                    title="Orders in Progress"
                    value="4"
                    icon={<Package className="w-6 h-6" />}
                    trend="+1"
                    trendUp={false} // Blue color since it's informational
                    color="orange"
                    onClick={() => router.push('/dashboard/buyer/orders')}
                />
                <StatsCard
                    title="Saved Sellers"
                    value="15"
                    icon={<Heart className="w-6 h-6" />}
                    trend="2 active now"
                    trendUp={true}
                    onClick={() => router.push('/dashboard/buyer/wishlist')}
                />
            </div>

            {/* Live Crop Prices Preview */}
            {showUpdateMessage && (
                <div className="flex justify-center animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full flex items-center gap-3 shadow-sm">
                        <span className="flex items-center gap-1.5 text-xs font-medium text-blue-700">
                            🕒 Last price update: 12:30 PM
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
                    <Link href="/dashboard/buyer/prices" className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline">
                        View All →
                    </Link>
                </div>

                <div>
                    <CropPriceRow
                        name="Wheat"
                        price="2,450"
                        trend="up"
                        change={1.2}
                        location="Honeypur Mandi"
                        updatedAt="2 mins ago"
                        onClick={() => handleCropClick({ name: "Wheat", price: "2,450", trend: "up", updatedAt: "2 mins ago" })}
                    />
                    <CropPriceRow
                        name="Paddy"
                        price="3,800"
                        trend="stable"
                        change={0.0}
                        location="Honeypur Mandi"
                        updatedAt="15 mins ago"
                        onClick={() => handleCropClick({ name: "Paddy", price: "3,800", trend: "stable", updatedAt: "15 mins ago" })}
                    />
                    <CropPriceRow
                        name="Maize"
                        price="1,950"
                        trend="down"
                        change={-0.8}
                        location="District Mandi"
                        updatedAt="1 hour ago"
                        onClick={() => handleCropClick({ name: "Maize", price: "1,950", trend: "down", updatedAt: "1 hour ago" })}
                    />
                    <CropPriceRow
                        name="Soybean"
                        price="4,200"
                        trend="up"
                        change={2.5}
                        location="Honeypur Mandi"
                        updatedAt="Just now"
                        onClick={() => handleCropClick({ name: "Soybean", price: "4,200", trend: "up", updatedAt: "Just now" })}
                    />
                </div>
            </div>

            {/* Recommended For You */}
            <RecommendedSection />

            {/* Available For You */}
            <AvailableListings />
        </div>
    );
}
// Force rebuild
