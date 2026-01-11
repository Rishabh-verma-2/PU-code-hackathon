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
        item.commodity.toLowerCase().includes(search.toLowerCase()) ||
        item.mandi.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 pt-44 lg:pt-52 pb-20 relative">
            {/* OVERLAY CARD */}
            {selectedProduct && (
                <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
                    <div
                        className="absolute inset-x-0 inset-y-0 bg-green-950/40 backdrop-blur-sm animate-fade-in"
                        onClick={() => setSelectedProduct(null)}
                    ></div>
                    <div className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl relative z-10 animate-pop-in border border-green-100">
                        <div className="bg-green-600 p-8 text-white relative">
                            <button
                                onClick={() => setSelectedProduct(null)}
                                className="absolute top-6 right-6 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                            <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                                Market Spotlight
                            </span>
                            <h2 className="text-4xl font-black mb-2">{selectedProduct.commodity}</h2>
                            <p className="opacity-90 font-bold flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                                Live from {selectedProduct.mandi} Mandi
                            </p>
                        </div>
                        <div className="p-8">
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Current Price</p>
                                    <p className="text-2xl font-black text-green-700">₹{selectedProduct.price}/q</p>
                                </div>
                                <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Daily Trend</p>
                                    <p className={`text-2xl font-black ${selectedProduct.status === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                        {selectedProduct.status === 'up' ? '▲' : '▼'}{selectedProduct.change}
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500 font-bold uppercase tracking-wider">Variety</span>
                                    <span className="text-gray-900 font-black">{selectedProduct.variety}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500 font-bold uppercase tracking-wider">Arrival Volume</span>
                                    <span className="text-gray-900 font-black">{selectedProduct.arrival}</span>
                                </div>
                                <hr className="border-gray-100" />
                                <p className="text-gray-600 leading-relaxed italic">
                                    "{selectedProduct.description}"
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <button className="flex-1 py-4 bg-green-600 text-white font-black rounded-2xl hover:bg-green-700 transition-all shadow-lg hover:shadow-green-200">
                                    Contact Mandi
                                </button>
                                <button className="px-6 py-4 bg-gray-100 text-gray-600 font-bold rounded-2xl hover:bg-gray-200 transition-all">
                                    Share
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                    <h1 className="text-4xl font-extrabold text-green-950 mb-4">Mandi Market Prices</h1>
                    <p className="text-lg text-gray-600">Daily updated arrival prices from APMC markets across India.</p>
                </div>

                {/* Filter Bar */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-8 flex flex-wrap gap-4 items-center">
                    <div className="flex-1 min-w-[300px] relative">
                        <input
                            type="text"
                            placeholder="Search commodity or mandi..."
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </div>
                    <select className="px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl font-bold text-gray-700 outline-none">
                        <option>All States</option>
                        <option>Madhya Pradesh</option>
                        <option>Maharashtra</option>
                        <option>Punjab</option>
                        <option>Haryana</option>
                    </select>
                </div>

                {/* Data Table */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-green-600 text-white">
                                <tr>
                                    <th className="px-8 py-5 font-bold uppercase tracking-wider text-sm">Commodity</th>
                                    <th className="px-8 py-5 font-bold uppercase tracking-wider text-sm">Mandi</th>
                                    <th className="px-8 py-5 font-bold uppercase tracking-wider text-sm">Variety</th>
                                    <th className="px-8 py-5 font-bold uppercase tracking-wider text-sm text-right">Min Price</th>
                                    <th className="px-8 py-5 font-bold uppercase tracking-wider text-sm text-right">Max Price</th>
                                    <th className="px-8 py-5 font-bold uppercase tracking-wider text-sm text-center">Trend</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredData.map((item) => (
                                    <tr key={item.id} className="hover:bg-green-50/50 transition-colors cursor-pointer" onClick={() => setSelectedProduct(item)}>
                                        <td className="px-8 py-6">
                                            <span className="font-bold text-gray-900">{item.commodity}</span>
                                            <span className="block text-xs text-gray-400 font-bold">{item.state}</span>
                                        </td>
                                        <td className="px-8 py-6 font-medium text-gray-600">{item.mandi}</td>
                                        <td className="px-8 py-6 font-medium text-gray-600">{item.variety}</td>
                                        <td className="px-8 py-6 text-right font-mono font-bold text-gray-900">₹{item.price - 100}</td>
                                        <td className="px-8 py-6 text-right font-mono font-bold text-green-700">₹{item.price}</td>
                                        <td className="px-8 py-6">
                                            <div className="flex justify-center">
                                                <span className={`px-3 py-1 rounded-full text-xs font-black flex items-center gap-1 ${item.status === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                    {item.status === 'up' ? '▲' : '▼'} {item.change}
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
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
        <Suspense fallback={<div className="min-h-screen bg-gray-50 pt-44 flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div></div>}>
            <MandiContent />
        </Suspense>
    );
}

