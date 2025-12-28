"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
    const [greeting, setGreeting] = useState("Good Morning");
    const [marketData, setMarketData] = useState<any[]>([]);
    const [allMarketData, setAllMarketData] = useState<any[]>([]); // Store original filtered data
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [suggestions, setSuggestions] = useState<string[]>([]);

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting("Good Morning");
        else if (hour < 18) setGreeting("Good Afternoon");
        else setGreeting("Good Evening");
    }, []);

    useEffect(() => {
        // Fetch simulated prices
        fetch('/Sample_Dataset/prices.json')
            .then(res => res.json())
            .then(data => {
                // Logic to process data:
                // 1. Find latest date
                // 2. Filter for nearby mandis (Hardcoded for demo: Pune, Nashik, etc.)
                // 3. Get trends

                // Get unique dates and sort
                const dates = Array.from(new Set(data.map((d: any) => d.date))).sort().reverse();
                const latestDate = dates[0];
                const prevDate = dates[1];

                const nearbyMandis = ['pune', 'nashik', 'aurangabad', 'indore']; // Demo: Nearby to "Pune"
                // const relevantCrops = ['wheat', 'onion', 'potato', 'soybean', 'tomato']; // Removed strict filter to allow search of everything

                // Get all crops relevant to nearby mandis
                const latestPrices = data.filter((d: any) => d.date === latestDate && nearbyMandis.includes(d.mandi_id));
                const prevPrices = data.filter((d: any) => d.date === prevDate && nearbyMandis.includes(d.mandi_id));

                const processed = latestPrices.map((curr: any) => {
                    const prev = prevPrices.find((p: any) => p.crop_id === curr.crop_id && p.mandi_id === curr.mandi_id);
                    const trend = prev ? curr.modal_price - prev.modal_price : 0;

                    return {
                        crop: curr.crop_id,
                        mandi: curr.mandi_id,
                        price: curr.modal_price,
                        trend: trend
                    };
                });

                setAllMarketData(processed);
                setMarketData(processed.slice(0, 6)); // Initial display limit
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load prices:", err);
                setLoading(false);
            });
    }, []);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        setSearchQuery(query);

        if (query.trim() === "") {
            setSuggestions([]);
            setMarketData(allMarketData.slice(0, 6));
            return;
        }

        // Filter suggestions (unique crop names)
        const uniqueCrops = Array.from(new Set(allMarketData.map(item => item.crop)));
        const filteredSuggestions = uniqueCrops.filter(crop => crop.toLowerCase().includes(query.toLowerCase()));
        setSuggestions(filteredSuggestions.slice(0, 5));

        // Filter main data
        const filteredData = allMarketData.filter(item => item.crop.toLowerCase().includes(query.toLowerCase()));
        setMarketData(filteredData);
    };

    const handleSuggestionClick = (cropName: string) => {
        setSearchQuery(cropName);
        setSuggestions([]);
        const filteredData = allMarketData.filter(item => item.crop.toLowerCase() === cropName.toLowerCase());
        setMarketData(filteredData);
    };

    return (
        <div className="min-h-screen bg-gray-50 pt-24 px-4 sm:px-6 lg:px-8 pb-12">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Welcome Section */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-green-50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            {greeting}, <span className="text-green-700">Kisan Bhai</span> 👋
                        </h1>
                        <p className="text-gray-500 font-medium">
                            Here's what's happening in your mandis today.
                        </p>
                        <div className="flex flex-wrap gap-4 mt-4">
                            <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                                <span className="text-red-500">📍</span> Pune • APMC Market
                            </div>
                            {/* <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                                <span>🗓</span> Prices updated today
                            </div> */}
                        </div>
                    </div>
                    {/* <div className="flex gap-3">
                        <button className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg shadow-green-200 transition-all">
                            + Add Crop
                        </button>
                        <button className="px-6 py-3 bg-white border-2 border-green-100 text-green-700 font-bold rounded-xl hover:bg-green-50 transition-all">
                            Check Rates
                        </button>
                    </div> */}
                </div>

                {/* Crop Search Section */}
                <div className="max-w-4xl mx-auto text-center py-6">
                    <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-8 leading-tight">
                        Which crop do you want to <br className="hidden md:block" /> check today?
                    </h2>

                    {/* Search Bar */}
                    <div className="relative max-w-2xl mx-auto mb-8 z-20">
                        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </div>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={handleSearch}
                            className="w-full pl-16 pr-6 py-5 bg-white border border-gray-100 rounded-2xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)] focus:ring-4 focus:ring-green-500/10 focus:border-green-500 outline-none text-lg text-gray-800 placeholder-gray-400 transition-all font-medium"
                            placeholder="Search crop name (e.g. Wheat, Onion)"
                        />
                        {/* Suggestions Dropdown */}
                        {suggestions.length > 0 && (
                            <div className="absolute w-full mt-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                                {suggestions.map((crop, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handleSuggestionClick(crop)}
                                        className="w-full text-left px-6 py-3 hover:bg-green-50 text-gray-700 font-medium capitalize transition-colors flex items-center justify-between group"
                                    >
                                        <span>{crop}</span>
                                        <svg className="w-4 h-4 text-gray-400 group-hover:text-green-600 opacity-0 group-hover:opacity-100 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Popular Chips */}
                    <div className="flex md:flex-wrap md:justify-center gap-3 overflow-x-auto pb-4 md:pb-0 px-1 no-scrollbar snap-x">
                        {["Wheat", "Rice", "Onion", "Potato", "Soybean", "Maize", "Cotton", "Tomato"].map((crop) => (
                            <button
                                key={crop}
                                className="flex-shrink-0 snap-center bg-white hover:bg-green-50 border border-gray-200 hover:border-green-200 rounded-full px-6 py-2.5 text-gray-700 hover:text-green-700 font-bold transition-all shadow-sm active:scale-95"
                            >
                                {crop}
                            </button>
                        ))}
                    </div>
                </div>

            </div>

            {/* Live Mandi Prices Section */}
            <div>
                <div className="flex items-center justify-between mb-6 px-2">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900">Live mandi prices near you</h2>
                    <button className="text-green-700 font-bold text-sm hover:underline">View All</button>
                </div>

                {loading ? (
                    <div className="text-center py-10 text-gray-500">Loading live prices...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {marketData.map((item, index) => (
                            <div key={index} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all active:scale-[0.98]">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 capitalize">{item.crop}</h3>
                                        <p className="text-gray-500 text-sm font-medium capitalize">{item.mandi} Mandi</p>
                                    </div>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${['wheat', 'maize'].includes(item.crop) ? 'bg-yellow-50' :
                                        ['onion', 'potato'].includes(item.crop) ? 'bg-amber-50' :
                                            ['tomato', 'chilli'].includes(item.crop) ? 'bg-red-50' : 'bg-green-50'
                                        }`}>
                                        {
                                            item.crop === 'wheat' ? '🌾' :
                                                item.crop === 'rice' ? '🍚' :
                                                    item.crop === 'onion' ? '🧅' :
                                                        item.crop === 'potato' ? '🥔' :
                                                            item.crop === 'tomato' ? '🍅' :
                                                                '🌱'
                                        }
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <span className="text-2xl font-bold text-gray-900">₹{item.price.toLocaleString()}</span>
                                    <span className="text-gray-400 text-sm font-medium ml-1">/ quintal</span>
                                </div>
                                <div className="flex items-center justify-between pt-3 border-t border-gray-50 mb-4">
                                    <span className={`font-bold text-sm flex items-center gap-1 ${item.trend > 0 ? 'text-green-600' : item.trend < 0 ? 'text-red-500' : 'text-gray-500'}`}>
                                        {item.trend > 0 ? '⬆' : item.trend < 0 ? '⬇' : '●'}
                                        {item.trend !== 0 ? ` ${item.trend > 0 ? '+' : ''}₹${Math.abs(item.trend)}` : ' Stable'}
                                    </span>
                                    <span className="text-gray-400 text-xs font-medium">Updated today</span>
                                </div>

                                {/* Quick Actions */}
                                <div className="grid grid-cols-3 gap-2 border-t border-gray-100 pt-4">
                                    <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-green-700 transition-colors group">
                                        <div className="w-8 h-8 rounded-full bg-gray-50 group-hover:bg-green-50 flex items-center justify-center transition-colors">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                        </div>
                                        <span className="text-[10px] font-bold uppercase tracking-wide">Call buyer</span>
                                    </button>
                                    <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-green-700 transition-colors group">
                                        <div className="w-8 h-8 rounded-full bg-gray-50 group-hover:bg-green-50 flex items-center justify-center transition-colors">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path></svg>
                                        </div>
                                        <span className="text-[10px] font-bold uppercase tracking-wide">Save</span>
                                    </button>
                                    <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-green-700 transition-colors group">
                                        <div className="w-8 h-8 rounded-full bg-gray-50 group-hover:bg-green-50 flex items-center justify-center transition-colors">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                                        </div>
                                        <span className="text-[10px] font-bold uppercase tracking-wide">Alert</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>



            {/* Recent Prices Section */}
            <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Live Market Prices</h2>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-100">
                                    <th className="p-4 font-semibold text-gray-600 text-sm">Crop</th>
                                    <th className="p-4 font-semibold text-gray-600 text-sm">Mandi</th>
                                    <th className="p-4 font-semibold text-gray-600 text-sm">Price (/qt)</th>
                                    <th className="p-4 font-semibold text-gray-600 text-sm">Trend</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {[
                                    { crop: "Wheat", mandi: "Pune APMC", price: "₹2,450", trend: "up" },
                                    { crop: "Onion", mandi: "Lasalgaon", price: "₹1,800", trend: "down" },
                                    { crop: "Soybean", mandi: "Latur", price: "₹4,100", trend: "stable" },
                                ].map((row, i) => (
                                    <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="p-4 font-medium text-gray-900 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 text-xs font-bold">
                                                {row.crop[0]}
                                            </div>
                                            {row.crop}
                                        </td>
                                        <td className="p-4 text-gray-600 font-medium">{row.mandi}</td>
                                        <td className="p-4 text-gray-900 font-bold">{row.price}</td>
                                        <td className="p-4">
                                            {row.trend === 'up' && <span className="text-green-600 bg-green-50 px-2 py-1 rounded-full text-xs font-bold">▲ Rising</span>}
                                            {row.trend === 'down' && <span className="text-red-500 bg-red-50 px-2 py-1 rounded-full text-xs font-bold">▼ Falling</span>}
                                            {row.trend === 'stable' && <span className="text-gray-500 bg-gray-100 px-2 py-1 rounded-full text-xs font-bold">● Stable</span>}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

        </div>
    );
}
