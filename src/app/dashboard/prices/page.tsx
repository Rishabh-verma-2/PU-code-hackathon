"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function MarketPricesPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');

    const filters = ['All', 'Grains', 'Vegetables', 'Fruits', 'Pulses'];

    const crops = [
        { id: 1, name: "Wheat (Lokwan)", category: "Grains", price: "₹2,400 – ₹2,550", mandi: "Pune APMC", distance: "12 km", updated: "2 hours ago", trend: "up", icon: "🌾" },
        { id: 2, name: "Onion (Red)", category: "Vegetables", price: "₹1,800 – ₹2,200", mandi: "Lasalgaon", distance: "45 km", updated: "4 hours ago", trend: "down", icon: "🧅" },
        { id: 3, name: "Soybean", category: "Pulses", price: "₹4,200 – ₹4,450", mandi: "Latur", distance: "120 km", updated: "1 day ago", trend: "stable", icon: "🌱" },
        { id: 4, name: "Tomato (Hybrid)", category: "Vegetables", price: "₹1,200 – ₹1,500", mandi: "Nashik", distance: "30 km", updated: "30 mins ago", trend: "up", icon: "🍅" },
        { id: 5, name: "Rice (Basmati)", category: "Grains", price: "₹3,800 – ₹4,100", mandi: "Pune APMC", distance: "12 km", updated: "5 hours ago", trend: "stable", icon: "🍚" },
        { id: 6, name: "Potato", category: "Vegetables", price: "₹1,100 – ₹1,300", mandi: "Manchar", distance: "25 km", updated: "1 hour ago", trend: "down", icon: "🥔" },
    ];

    const filteredCrops = crops.filter(crop => {
        const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = activeFilter === 'All' || crop.category === activeFilter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="min-h-screen bg-gray-50 pt-24 px-4 sm:px-6 lg:px-8 pb-12">
            <div className="max-w-4xl mx-auto">
                {/* Header with Back Button */}
                <div className="mb-8">
                    <Link href="/dashboard" className="inline-flex items-center text-gray-500 hover:text-green-600 transition-colors mb-4 group">
                        <svg className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                        Back to Dashboard
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-900">Live Market Prices 📈</h1>
                    <p className="text-gray-600 mt-2">Real-time prices from mandis near you.</p>
                </div>

                {/* Search and Filter */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-8 sticky top-20 z-30">
                    <div className="relative mb-4">
                        <input
                            type="text"
                            placeholder="Search crops (e.g., Wheat, Onion)..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                        />
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${activeFilter === filter
                                        ? 'bg-green-600 text-white shadow-md shadow-green-200'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Crops Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredCrops.length > 0 ? (
                        filteredCrops.map((crop) => (
                            <div key={crop.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-green-200 transition-all group duration-300">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                            {crop.icon}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900 text-lg">{crop.name}</h3>
                                            <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-0.5 rounded-full">{crop.category}</span>
                                        </div>
                                    </div>
                                    <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg ${crop.trend === 'up' ? 'bg-green-100 text-green-700' :
                                            crop.trend === 'down' ? 'bg-red-100 text-red-700' :
                                                'bg-gray-100 text-gray-600'
                                        }`}>
                                        {crop.trend === 'up' && '↗ Up'}
                                        {crop.trend === 'down' && '↘ Down'}
                                        {crop.trend === 'stable' && '— Stable'}
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <p className="text-gray-500 text-xs mb-1">Current Price</p>
                                    <p className="text-2xl font-bold text-gray-900">{crop.price} <span className="text-sm text-gray-400 font-normal">/ qtl</span></p>
                                </div>

                                <div className="flex items-center justify-between text-sm text-gray-600 bg-gray-50 p-3 rounded-xl mb-4">
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                        <span className="font-semibold">{crop.mandi}</span>
                                        <span className="text-xs text-gray-400">({crop.distance})</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                                    <div className="flex items-center gap-1 text-[10px] text-gray-400 font-medium">
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                        Updated {crop.updated}
                                    </div>
                                    <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-md shadow-green-200">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                        <span className="font-bold text-sm">Contact Buyer</span>
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-1 md:col-span-2 text-center py-12">
                            <p className="text-gray-500">No crops found matching your search.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
