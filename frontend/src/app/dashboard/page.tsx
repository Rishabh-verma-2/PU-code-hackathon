
"use client";

import { useState } from "react";
import Link from "next/link";
import StatsCard from "@/components/dashboard/StatsCard";
import CropPriceRow from "@/components/dashboard/CropPriceRow";
import PriceTrendModal from "@/components/dashboard/PriceTrendModal";
import RecentListings from "@/components/dashboard/RecentListings";
import OrdersSnapshot from "@/components/dashboard/OrdersSnapshot";

import RecentTransactions from "@/components/dashboard/RecentTransactions";

export default function DashboardPage() {
    const [selectedCrop, setSelectedCrop] = useState<any>(null);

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

            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
                <div className="relative z-10 flex items-center justify-between">
                    <div>
                        <p className="text-green-100 font-medium text-xs mb-0.5">Monday, 12th Jan</p>
                        <h1 className="text-lg md:text-2xl font-bold leading-tight">Good Morning, Ramesh!</h1>
                    </div>

                    <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-xl flex-shrink-0">
                        <span className="text-xl">⛅</span>
                        <div className="text-right">
                            <p className="font-bold text-sm leading-none">24°C</p>
                            <p className="text-[10px] text-green-50 opacity-90 hidden sm:block">Partly Cloudy</p>
                        </div>
                    </div>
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
                        icon={<span className="text-xl">🌾</span>}
                        trend="+3 this week"
                        trendUp={true}
                    />
                </Link>
                <Link href="/dashboard/orders" className="block transition-transform hover:scale-[1.02]">
                    <StatsCard
                        title="New Orders"
                        value="5"
                        icon={<span className="text-xl">📦</span>}
                        trend="Today"
                        trendUp={true}
                    />
                </Link>
                <Link href="/dashboard/payments" className="block transition-transform hover:scale-[1.02]">
                    <StatsCard
                        title="Earnings (Jan)"
                        value="₹ 45k"
                        icon={<span className="text-xl">💰</span>}
                        trend="+15% vs last month"
                        trendUp={true}
                    />
                </Link>
                <Link href="/dashboard/transport" className="block transition-transform hover:scale-[1.02]">
                    <StatsCard
                        title="Transport Req"
                        value="2"
                        icon={<span className="text-xl">🚚</span>}
                        trend="Pending"
                        trendUp={false}
                    />
                </Link>
            </div>

            {/* Live Crop Prices Preview */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
                    <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        📈 Live Market Rates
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
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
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
