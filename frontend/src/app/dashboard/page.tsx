
"use client";

import { useState } from "react";
import Link from "next/link";
import StatsCard from "@/components/dashboard/farmer/StatsCard";
import CropPriceRow from "@/components/dashboard/farmer/CropPriceRow";
import PriceTrendModal from "@/components/dashboard/farmer/PriceTrendModal";
import RecentListings from "@/components/dashboard/farmer/RecentListings";
import OrdersSnapshot from "@/components/dashboard/farmer/OrdersSnapshot";
import WeatherModal from "@/components/dashboard/farmer/WeatherModal";

import RecentTransactions from "@/components/dashboard/farmer/RecentTransactions";
import { Sprout, Package, IndianRupee, Truck, TrendingUp, CloudSun, Lightbulb } from "lucide-react";

export default function DashboardPage() {
    const [selectedCrop, setSelectedCrop] = useState<any>(null);
    const [isWeatherModalOpen, setIsWeatherModalOpen] = useState(false);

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

            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
                <div className="relative z-10 flex items-center justify-between">
                    <div>
                        <p className="text-green-100 font-medium text-xs mb-0.5">Monday, 12th Jan</p>
                        <h1 className="text-lg md:text-2xl font-bold leading-tight">Good Morning, Ramesh!</h1>
                    </div>

                    <button
                        onClick={() => setIsWeatherModalOpen(true)}
                        className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-xl flex-shrink-0 hover:bg-white/30 transition-colors cursor-pointer"
                    >
                        <CloudSun className="w-6 h-6 text-white" />
                        <div className="text-right">
                            <p className="font-bold text-sm leading-none">24°C</p>
                            <p className="text-[10px] text-green-50 opacity-90 hidden sm:block">Partly Cloudy</p>
                        </div>
                    </button>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
            </div>

            {/* Quick Stats */}
            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Link href="/dashboard/listings" className="block transition-transform hover:scale-[1.02]">
                    <StatsCard
                        title="Active Listings"
                        value="12"
                        icon={
                            <div className="p-2.5 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg shadow-green-200 text-white">
                                <Sprout className="w-5 h-5" />
                            </div>
                        }
                        trend="+3 this week"
                        trendUp={true}
                    />
                </Link>
                <Link href="/dashboard/orders" className="block transition-transform hover:scale-[1.02]">
                    <StatsCard
                        title="New Orders"
                        value="5"
                        icon={
                            <div className="p-2.5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-200 text-white">
                                <Package className="w-5 h-5" />
                            </div>
                        }
                        trend="Today"
                        trendUp={true}
                    />
                </Link>
                <Link href="/dashboard/payments" className="block transition-transform hover:scale-[1.02]">
                    <StatsCard
                        title="Earnings (Jan)"
                        value="₹ 45k"
                        icon={
                            <div className="p-2.5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl shadow-lg shadow-orange-200 text-white">
                                <IndianRupee className="w-5 h-5" />
                            </div>
                        }
                        trend="+15% vs last month"
                        trendUp={true}
                    />
                </Link>
                <Link href="/dashboard/transport" className="block transition-transform hover:scale-[1.02]">
                    <StatsCard
                        title="Transport Req"
                        value="2"
                        icon={
                            <div className="p-2.5 bg-gradient-to-br from-purple-500 to-fuchsia-600 rounded-xl shadow-lg shadow-purple-200 text-white">
                                <Truck className="w-5 h-5" />
                            </div>
                        }
                        trend="Pending"
                        trendUp={false}
                    />
                </Link>
            </div>

            {/* Live Crop Prices Preview */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
                    <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-green-600" /> Live Market Rates
                    </h2>
                    <Link href="/dashboard/prices" className="text-sm font-bold text-green-600 hover:text-green-700 hover:underline">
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
                    <h3 className="font-bold text-gray-900 text-sm">Market Insight</h3>
                    <p className="text-sm text-gray-600 mt-1">
                        Wheat prices in <span className="font-bold text-blue-800">Honeypur Mandi</span> have increased by <span className="text-green-600 font-bold">5%</span> today. Good time to sell!
                    </p>
                </div>
            </div>
        </div>
    );
}
