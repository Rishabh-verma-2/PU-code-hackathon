"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Footer from "@/components/Footer";

const MANDI_DATA = [
    { id: 1, commodity: "Wheat", variety: "Kanak", mandi: "Bhopal", state: "MP", price: 2450, arrival: "500 q", status: "up", change: "+2.4%", description: "High-quality sharbati wheat from the heart of Madhya Pradesh." },
    { id: 2, commodity: "Onion", variety: "Red", mandi: "Nashik", state: "MH", price: 1980, arrival: "1200 q", status: "down", change: "-1.8%", description: "Fresh red onions from Nashik, known for long shelf life." },
    { id: 3, commodity: "Rice", variety: "Basmati", mandi: "Karnal", state: "HR", price: 3200, arrival: "800 q", status: "up", change: "+3.1%", description: "Aromatic long-grain basmati rice from the fields of Haryana." },
    { id: 4, commodity: "Soybean", variety: "Yellow", mandi: "Indore", state: "MP", price: 5200, arrival: "300 q", status: "up", change: "+4.2%", description: "Rich protein soybean, freshly harvested and graded." },
    { id: 5, commodity: "Potato", variety: "Jyoti", mandi: "Agra", state: "UP", price: 850, arrival: "2500 q", status: "down", change: "-2.5%", description: "Premium Jyoti potatoes, perfect for household and industrial use." },
    { id: 6, commodity: "Cotton", variety: "Long Staple", mandi: "Rajkot", state: "GJ", price: 7200, arrival: "150 q", status: "up", change: "+1.9%", description: "Long-staple cotton fibers, ideal for high-end textile production." },
];

function MandiContent() {
    const searchParams = useSearchParams();
    const [search, setSearch] = useState("");
    const [selectedProduct, setSelectedProduct] = useState<any>(null);
    const [activeTab, setActiveTab] = useState("All");

    useEffect(() => {
        const productQuery = searchParams.get("product");
        if (productQuery) {
            const found = MANDI_DATA.find(item =>
                item.commodity.toLowerCase() === productQuery.toLowerCase()
            );
            if (found) {
                setSelectedProduct(found);
            }
        }
    }, [searchParams]);

    const filteredData = MANDI_DATA.filter(item =>
        (activeTab === "All" || item.state === activeTab) &&
        (item.commodity.toLowerCase().includes(search.toLowerCase()) ||
            item.mandi.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div className="min-h-screen bg-gray-50/50 pt-32 lg:pt-48 pb-20 relative">

            {/* BACKGROUND DECOR */}
            <div className="fixed top-0 left-0 w-full h-96 bg-linear-to-b from-green-50 to-transparent -z-10"></div>

            {/* OVERLAY CARD */}
            {selectedProduct && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-x-0 inset-y-0 bg-black/20 backdrop-blur-sm animate-fade-in"
                        onClick={() => setSelectedProduct(null)}
                    ></div>
                    <div className="bg-white rounded-[2rem] w-full max-w-lg overflow-hidden shadow-2xl relative z-10 animate-pop-in border border-white/50">
                        <div className="bg-green-600 p-6 md:p-8 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                            <button
                                onClick={() => setSelectedProduct(null)}
                                className="absolute top-4 right-4 w-9 h-9 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all backdrop-blur-md z-50 cursor-pointer"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                            <div className="relative">
                                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 border border-white/10">
                                    Live Update
                                </span>
                                <h2 className="text-3xl md:text-4xl font-black mb-2 tracking-tight">{selectedProduct.commodity}</h2>
                                <p className="opacity-90 font-medium flex items-center gap-2 text-sm md:text-base">
                                    <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse shadow-[0_0_10px_rgba(134,239,172,0.8)]"></span>
                                    {selectedProduct.mandi} Mandi, {selectedProduct.state}
                                </p>
                            </div>
                        </div>
                        <div className="p-6 md:p-8">
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Price / Quintal</p>
                                    <p className="text-2xl font-black text-gray-900">₹{selectedProduct.price}</p>
                                </div>
                                <div className={`p-4 rounded-2xl border ${selectedProduct.status === 'up' ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                                    <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest mb-1">Today's Trend</p>
                                    <p className={`text-2xl font-black ${selectedProduct.status === 'up' ? 'text-green-700' : 'text-red-700'}`}>
                                        {selectedProduct.status === 'up' ? '▲' : '▼'} {selectedProduct.change}
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between items-center text-sm py-2 border-b border-dashed border-gray-200">
                                    <span className="text-gray-500 font-medium">Variety</span>
                                    <span className="text-gray-900 font-bold">{selectedProduct.variety}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm py-2 border-b border-dashed border-gray-200">
                                    <span className="text-gray-500 font-medium">Arrival Volume</span>
                                    <span className="text-gray-900 font-bold">{selectedProduct.arrival}</span>
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed mt-4 bg-gray-50 p-4 rounded-xl border border-gray-100 italic">
                                    "{selectedProduct.description}"
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <button className="flex-1 py-3.5 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-600/20 active:scale-95">
                                    Contact Mandi
                                </button>
                                <button className="px-5 py-3.5 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-all active:scale-95">
                                    Share
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* HERO HEADER */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wide mb-3">
                            Market Intelligence
                        </span>
                        <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                            Live Mandi <span className="text-transparent bg-clip-text bg-linear-to-r from-green-600 to-emerald-600">Prices</span>
                        </h1>
                        <p className="text-gray-500 mt-3 text-lg max-w-xl">
                            Real-time pricing data from 2,500+ APMC mandis across India. Updated every 4 hours.
                        </p>
                    </div>

                    {/* KEY STATS - TOP RIGHT (Desktop) */}
                    <div className="hidden md:flex gap-4">
                        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Top Gainer</p>
                                <p className="text-sm font-black text-gray-900">Soybean <span className="text-green-600 text-xs">+4.2%</span></p>
                            </div>
                        </div>
                        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Last Update</p>
                                <p className="text-sm font-black text-gray-900">10:45 AM Today</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CONTROLS BAR */}
                <div className="sticky top-20 z-30 bg-white/80 backdrop-blur-xl p-2 rounded-[1.5rem] shadow-lg shadow-gray-200/50 border border-white/50 mb-8">
                    <div className="flex flex-col md:flex-row gap-2">
                        <div className="relative flex-1">
                            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            <input
                                type="text"
                                placeholder="Search commodity or mandi..."
                                className="w-full pl-12 pr-4 py-3 bg-gray-50/50 hover:bg-white focus:bg-white border border-transparent focus:border-green-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-green-500/10 transition-all font-medium text-gray-700"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 md:pb-0 px-1 md:px-0">
                            {['All', 'MP', 'MH', 'HR', 'UP', 'GJ'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-5 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${activeTab === tab
                                        ? 'bg-green-600 text-white shadow-lg shadow-green-600/20 transform scale-105'
                                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-green-700'
                                        }`}
                                >
                                    {tab === 'All' ? 'All States' : tab}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* DATA TABLE (Desktop) */}
                <div className="hidden md:block bg-white rounded-3xl shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50/50 border-b border-gray-100">
                            <tr>
                                <th className="px-8 py-5 font-bold uppercase tracking-wider text-xs text-gray-400">Commodity</th>
                                <th className="px-8 py-5 font-bold uppercase tracking-wider text-xs text-gray-400">Mandi / State</th>
                                <th className="px-8 py-5 font-bold uppercase tracking-wider text-xs text-gray-400">Variety</th>
                                <th className="px-8 py-5 font-bold uppercase tracking-wider text-xs text-gray-400 text-right">Model Price</th>
                                <th className="px-8 py-5 font-bold uppercase tracking-wider text-xs text-gray-400 text-right">Arrivals</th>
                                <th className="px-8 py-5 font-bold uppercase tracking-wider text-xs text-gray-400 text-center">Trend 24h</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredData.map((item) => (
                                <tr
                                    key={item.id}
                                    className="hover:bg-green-50/30 transition-all cursor-pointer group"
                                    onClick={() => setSelectedProduct(item)}
                                >
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-lg font-bold text-gray-400 group-hover:bg-white group-hover:text-green-600 group-hover:shadow-md transition-all">
                                                {item.commodity[0]}
                                            </div>
                                            <span className="font-bold text-gray-900 text-base">{item.commodity}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-gray-700">{item.mandi}</span>
                                            <span className="text-xs font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded w-fit mt-0.5">{item.state}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 font-medium text-gray-500">{item.variety}</td>
                                    <td className="px-8 py-5 text-right">
                                        <span className="font-mono font-bold text-gray-900 text-lg">₹{item.price}</span>
                                        <span className="block text-[10px] text-gray-400 font-medium">per quintal</span>
                                    </td>
                                    <td className="px-8 py-5 text-right font-medium text-gray-600">{item.arrival}</td>
                                    <td className="px-8 py-5">
                                        <div className="flex justify-center">
                                            <span className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 ${item.status === 'up' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                                                {item.status === 'up' ?
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg> :
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
                                                }
                                                {item.change}
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filteredData.length === 0 && (
                        <div className="p-12 text-center text-gray-400">
                            <p>No commodities found matching your search.</p>
                        </div>
                    )}
                </div>

                {/* MOBILE CARDS (Visible only on mobile) */}
                <div className="md:hidden grid grid-cols-1 gap-4">
                    {filteredData.map((item) => (
                        <div
                            key={item.id}
                            onClick={() => setSelectedProduct(item)}
                            className="bg-white rounded-[2rem] p-5 shadow-sm border border-gray-100 relative overflow-hidden group active:scale-95 transition-all"
                        >
                            {/* Decorative Background */}
                            <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-[4rem] -mr-4 -mt-4 opacity-50 ${item.status === 'up' ? 'bg-green-50' : 'bg-red-50'}`}></div>

                            <div className="relative z-10">
                                {/* Header */}
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-500 rounded-md text-[10px] font-bold uppercase tracking-wider mb-2">{item.variety}</span>
                                        <h3 className="text-xl font-black text-gray-900 leading-none mb-1">{item.commodity}</h3>
                                        <p className="text-sm font-medium text-gray-500 flex items-center gap-1">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                            {item.mandi}, {item.state}
                                        </p>
                                    </div>
                                    <div className={`flex flex-col items-end ${item.status === 'up' ? 'text-green-600' : 'text-red-500'}`}>
                                        <span className="text-xl font-black">{item.status === 'up' ? '↗' : '↘'}</span>
                                        <span className="text-xs font-bold bg-white/50 backdrop-blur-sm px-1 rounded">{item.change}</span>
                                    </div>
                                </div>

                                {/* Price Range Section */}
                                <div className="pt-4 border-t border-dashed border-gray-100">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Market Price Range</p>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-lg font-bold text-gray-400 decoration-gray-300">₹{item.price - 100}</span>
                                        <span className="text-sm text-gray-300 font-medium">to</span>
                                        <span className={`text-2xl font-black ${item.status === 'up' ? 'text-green-700' : 'text-gray-900'}`}>₹{item.price}</span>
                                        <span className="text-xs font-medium text-gray-400 ml-auto">per quintal</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
            <div className="mt-20">
                <Footer />
            </div>
        </div>
    );
}

export default function MandiPricesPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-white pt-44 flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div></div>}>
            <MandiContent />
        </Suspense>
    );
}
