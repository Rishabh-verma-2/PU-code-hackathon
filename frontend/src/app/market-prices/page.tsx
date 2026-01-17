"use client";

import { useState, useEffect, Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Footer from "@/components/Footer";
import { mandiService, MandiRecord } from "@/services/mandiService";
import { Filter, X, ChevronDown, Clock, TrendingUp, TrendingDown, Minus } from "lucide-react";
import CustomSelect from "@/components/CustomSelect";

function MandiContent() {
    const searchParams = useSearchParams();
    const [search, setSearch] = useState("");
    const [selectedProduct, setSelectedProduct] = useState<any>(null);
    const [activeTab, setActiveTab] = useState("All");

    // Advanced Filters State
    const [showFilters, setShowFilters] = useState(false);
    const [selectedState, setSelectedState] = useState("All");
    const [selectedDistrict, setSelectedDistrict] = useState("All");
    const [selectedMandi, setSelectedMandi] = useState("All");
    const [selectedCommodity, setSelectedCommodity] = useState("All");

    // State Mapping for abbreviations
    const stateMap: { [key: string]: string } = {
        "Andhra Pradesh": "AP", "Arunachal Pradesh": "AR", "Assam": "AS", "Bihar": "BR",
        "Chhattisgarh": "CG", "Goa": "GA", "Gujarat": "GJ", "Haryana": "HR",
        "Himachal Pradesh": "HP", "Jharkhand": "JH", "Karnataka": "KA", "Kerala": "KL",
        "Madhya Pradesh": "MP", "Maharashtra": "MH", "Manipur": "MN", "Meghalaya": "ML",
        "Mizoram": "MZ", "Nagaland": "NL", "Odisha": "OD", "Punjab": "PB",
        "Rajasthan": "RJ", "Sikkim": "SK", "Tamil Nadu": "TN", "Telangana": "TS",
        "Tripura": "TR", "Uttar Pradesh": "UP", "Uttarakhand": "UK", "West Bengal": "WB"
    };

    // Live Data State
    const [prices, setPrices] = useState<MandiRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [updatedTime, setUpdatedTime] = useState<string>("Just now");

    // Initial Data Fetch
    useEffect(() => {
        const fetchPrices = async () => {
            setLoading(true);
            try {
                const data = await mandiService.getPrices(2000, 0);
                if (data.success) {
                    setPrices(data.records);
                    if (data.updated) {
                        setUpdatedTime(new Date(data.updated * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
                    }
                } else {
                    setError("Failed to load market prices.");
                }
            } catch (err) {
                setError("Unable to connect to market service.");
            } finally {
                setLoading(false);
            }
        };
        fetchPrices();
    }, []);

    // Derived Lists for Filters (Cascading Logic)

    // 1. Get States from data
    const states = useMemo(() => {
        const s = new Set(prices.map(p => p.state));
        return ["All", ...Array.from(s).sort()];
    }, [prices]);

    // 2. Get Districts based on selected State AND Commodity
    const districts = useMemo(() => {
        let filtered = prices;
        if (selectedState !== "All") {
            filtered = filtered.filter(p => p.state === selectedState);
        }
        if (selectedCommodity !== "All") {
            filtered = filtered.filter(p => p.commodity === selectedCommodity);
        }
        const d = new Set(filtered.map(p => p.district));
        return ["All", ...Array.from(d).sort()];
    }, [prices, selectedState, selectedCommodity]);

    // 3. Get Mandis based on selected District (and State) AND Commodity
    const mandis = useMemo(() => {
        let filtered = prices;
        if (selectedState !== "All") {
            filtered = filtered.filter(p => p.state === selectedState);
        }
        if (selectedDistrict !== "All") {
            filtered = filtered.filter(p => p.district === selectedDistrict);
        }
        if (selectedCommodity !== "All") {
            filtered = filtered.filter(p => p.commodity === selectedCommodity);
        }
        const m = new Set(filtered.map(p => p.market));
        return ["All", ...Array.from(m).sort()];
    }, [prices, selectedState, selectedDistrict, selectedCommodity]);

    // 4. Get Commodities (Global or Contextual? Contextual is better)
    const commodities = useMemo(() => {
        let filtered = prices;
        if (selectedState !== "All") filtered = filtered.filter(p => p.state === selectedState);
        if (selectedDistrict !== "All") filtered = filtered.filter(p => p.district === selectedDistrict);
        if (selectedMandi !== "All") filtered = filtered.filter(p => p.market === selectedMandi);

        const c = new Set(filtered.map(p => p.commodity));
        return ["All", ...Array.from(c).sort()];
    }, [prices, selectedState, selectedDistrict, selectedMandi]);


    const filteredData = useMemo(() => {
        return prices.map((record, index) => {
            // Trend Logic: Simple Intraday comparison based on Min/Max vs Modal
            const min = parseFloat(record.min_price);
            const max = parseFloat(record.max_price);
            const modal = parseFloat(record.modal_price);
            let status = "stable";
            let change = "Avg";

            if (max > min) {
                const range = max - min;
                const position = (modal - min) / range;
                if (position > 0.7) { status = "up"; change = "High"; }
                else if (position < 0.3) { status = "down"; change = "Low"; }
                else { status = "stable"; change = "Avg"; }
            }

            return {
                id: index,
                commodity: record.commodity,
                variety: record.variety,
                mandi: record.market,
                state: record.state, // Changed to keep full state name for filtering comparison, mapped in UI
                stateCode: stateMap[record.state] || record.state.substring(0, 2).toUpperCase(),
                price: record.modal_price,
                min_price: record.min_price,
                max_price: record.max_price,
                arrival_date: record.arrival_date,
                arrival: "N/A",
                status: status,
                change: change,
                description: `Live price for ${record.commodity} in ${record.market}, ${record.district}.`
            };
        }).filter(item => {
            // Updated Cascading Filter Logic
            const matchesState = selectedState === "All" || item.state === selectedState;
            const matchesDistrict = selectedDistrict === "All" || prices[item.id].district === selectedDistrict;
            const matchesMandi = selectedMandi === "All" || item.mandi === selectedMandi;
            const matchesCommodity = selectedCommodity === "All" || item.commodity === selectedCommodity;

            // Search text match
            const matchesSearch = item.commodity.toLowerCase().includes(search.toLowerCase()) ||
                item.mandi.toLowerCase().includes(search.toLowerCase());

            return matchesState && matchesDistrict && matchesMandi && matchesCommodity && matchesSearch;
        });
    }, [prices, search, selectedState, selectedDistrict, selectedMandi, selectedCommodity]);

    // Effect for URL params (Deep linking)
    useEffect(() => {
        const productQuery = searchParams.get("product");
        if (productQuery) setSearch(productQuery);
    }, [searchParams]);



    const [visibleCount, setVisibleCount] = useState(20);

    // Reset pagination when filters change
    useEffect(() => {
        setVisibleCount(20);
    }, [search, selectedState, selectedDistrict, selectedMandi, selectedCommodity, activeTab]);

    const visibleData = useMemo(() => {
        return filteredData.slice(0, visibleCount);
    }, [filteredData, visibleCount]);

    const handleLoadMore = () => {
        setVisibleCount(prev => prev + 20);
    };

    return (
        <div className="min-h-screen bg-gray-50/50 pt-28 lg:pt-32 pb-20 relative">

            {/* ... (keep existing JSX until Mobile Cards section) ... */}
            {/* BACKGROUND DECOR */}
            <div className="fixed top-0 left-0 w-full h-96 bg-linear-to-b from-green-50 to-transparent -z-10"></div>

            {/* ERROR ALERT */}
            {error && (
                <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <strong className="font-bold">Error: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            )}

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
                                <X className="w-5 h-5 text-white" />
                            </button>
                            <div className="relative">
                                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 border border-white/10">
                                    Live Update • {updatedTime}
                                </span>
                                <h2 className="text-3xl md:text-4xl font-black mb-2 tracking-tight">{selectedProduct.commodity}</h2>
                                <p className="opacity-90 font-medium flex items-center gap-2 text-sm md:text-base">
                                    <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse shadow-[0_0_10px_rgba(134,239,172,0.8)]"></span>
                                    {selectedProduct.mandi} Mandi, {selectedProduct.stateCode}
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
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-12">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                            Live Mandi <span className="text-green-600">Prices</span>
                        </h1>
                        <p className="text-gray-500 mt-2 text-sm md:text-base flex items-center gap-2">
                            <Clock className="w-4 h-4" /> Updated: {updatedTime} today
                        </p>
                    </div>
                </div>

                {/* CONTROLS BAR */}
                <div className="sticky top-20 z-30 bg-white/80 backdrop-blur-xl p-3 rounded-[1.5rem] shadow-lg shadow-gray-200/50 border border-white/50 mb-8 space-y-3">
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <input
                                type="text"
                                placeholder="Search commodity or mandi..."
                                className="w-full pl-4 pr-10 py-3 bg-gray-50 hover:bg-white focus:bg-white border border-transparent focus:border-green-200 rounded-2xl focus:outline-none transition-all font-medium text-gray-700"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`p-3 rounded-2xl border transition-all ${showFilters ? 'bg-green-100 border-green-200 text-green-700' : 'bg-gray-50 border-transparent text-gray-600'}`}
                        >
                            <Filter className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Advanced Filters Drawer */}
                    {showFilters && (
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 animate-slide-down">
                            <CustomSelect
                                label="State"
                                options={states}
                                value={selectedState}
                                onChange={setSelectedState}
                                searchable
                            />
                            <CustomSelect
                                label="District"
                                options={districts}
                                value={selectedDistrict}
                                onChange={setSelectedDistrict}
                                searchable
                            />
                            <CustomSelect
                                label="Mandi"
                                options={mandis}
                                value={selectedMandi}
                                onChange={setSelectedMandi}
                                searchable
                            />
                            <CustomSelect
                                label="Commodity"
                                options={commodities}
                                value={selectedCommodity}
                                onChange={setSelectedCommodity}
                                searchable
                            />
                        </div>
                    )}
                </div>

                {/* MOBILE CARDS */}
                <div className="md:hidden grid grid-cols-1 gap-3">
                    {loading ? (
                        <div className="flex justify-center p-8"><div className="w-8 h-8 border-2 border-green-600 border-t-transparent rounded-full animate-spin"></div></div>
                    ) : (
                        visibleData.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => setSelectedProduct(item)}
                                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 active:scale-[0.98] transition-all relative overflow-hidden"
                            >
                                <div className="flex justify-between items-start">
                                    <div className="max-w-[70%]">
                                        <h3 className="text-lg font-black text-gray-900 leading-tight">{item.commodity}</h3>
                                        <p className="text-xs text-gray-500 font-medium mt-1">{item.mandi}, {item.state}</p>
                                        <span className="inline-block mt-2 px-2 py-0.5 bg-gray-100 text-[10px] font-bold text-gray-500 rounded-md uppercase tracking-wide">
                                            {item.variety}
                                        </span>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-lg font-black text-green-700">₹{item.price}</p>
                                        <p className="text-[10px] text-gray-400 font-medium">/quintal</p>

                                        {/* Trend Indicator */}
                                        <div className={`flex items-center justify-end gap-1 mt-1 text-xs font-bold ${item.status === 'up' ? 'text-orange-500' : item.status === 'down' ? 'text-blue-500' : 'text-gray-400'}`}>
                                            {item.status === 'up' ? <TrendingUp className="w-3 h-3" /> : item.status === 'down' ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                                            {item.change}
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-3 pt-3 border-t border-dashed border-gray-100 flex justify-between items-center text-xs text-gray-500">
                                    <span>Range: ₹{item.min_price} - ₹{item.max_price}</span>
                                    <span>{item.arrival_date}</span>
                                </div>
                            </div>
                        ))
                    )}
                    {!loading && filteredData.length === 0 && <p className="text-center text-gray-400 py-8">No results found.</p>}
                </div>

                {/* DESKTOP TABLE */}
                <div className="hidden md:block bg-white rounded-3xl shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
                    {loading ? (
                        <div className="flex justify-center p-12">
                            <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-50/50 border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4 font-bold uppercase text-xs text-gray-400">Commodity</th>
                                    <th className="px-6 py-4 font-bold uppercase text-xs text-gray-400">Mandi</th>
                                    <th className="px-6 py-4 font-bold uppercase text-xs text-gray-400 text-right">Min/Max</th>
                                    <th className="px-6 py-4 font-bold uppercase text-xs text-gray-400 text-right">Modal Price</th>
                                    <th className="px-6 py-4 font-bold uppercase text-xs text-gray-400 text-center">Trend</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {visibleData.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="hover:bg-green-50/30 transition-all cursor-pointer group"
                                        onClick={() => setSelectedProduct(item)}
                                    >
                                        <td className="px-6 py-4">
                                            <span className="font-bold text-gray-900 block">{item.commodity}</span>
                                            <span className="text-xs text-gray-400">{item.variety}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-bold text-gray-700 block">{item.mandi}</span>
                                            <span className="text-xs font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{item.state}</span>
                                        </td>
                                        <td className="px-6 py-4 text-right font-mono text-xs text-gray-500">
                                            {item.min_price} - {item.max_price}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <span className="font-mono font-bold text-gray-900 text-base">₹{item.price}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold uppercase ${item.status === 'up' ? 'bg-orange-50 text-orange-600' : item.status === 'down' ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                                                {item.change}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                    {!loading && filteredData.length === 0 && (
                        <div className="p-12 text-center text-gray-400">
                            <p>No commodities found matching your search.</p>
                        </div>
                    )}
                </div>

                {/* LOAD MORE BUTTON */}
                {filteredData.length > visibleCount && (
                    <div className="mt-8 mb-4 flex justify-center">
                        <button
                            onClick={handleLoadMore}
                            className="px-6 py-3 bg-white border border-gray-200 text-gray-600 hover:text-green-600 hover:border-green-600 font-bold rounded-xl shadow-sm transition-all active:scale-95"
                        >
                            Load More Results ({filteredData.length - visibleCount} remaining)
                        </button>
                    </div>
                )}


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
