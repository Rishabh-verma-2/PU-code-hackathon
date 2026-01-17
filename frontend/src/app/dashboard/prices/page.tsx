"use client";

import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import CropPriceRow from "@/components/dashboard/farmer/CropPriceRow";
import PriceTrendModal from "@/components/dashboard/farmer/PriceTrendModal";
import { Search, Sparkles, Filter, X, RefreshCw, AlertCircle } from "lucide-react";
import { mandiService, MandiRecord } from "@/services/mandiService";

export default function MarketPricesPage() {
    const [selectedCrop, setSelectedCrop] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedLocation, setSelectedLocation] = useState("All Mandis");
    const [sortBy, setSortBy] = useState("default");
    const [isSmartSearchActive, setIsSmartSearchActive] = useState(false);

    // Live Data State
    const [prices, setPrices] = useState<MandiRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Initial Data Fetch
    useEffect(() => {
        fetchPrices();
    }, []);

    const fetchPrices = async () => {
        setLoading(true);
        setError(null);
        try {
            // Fetch a larger batch for client-side filtering initially
            // In a real production app, we would debounce search and call API with filters
            const data = await mandiService.getPrices(100, 0);
            if (data.success) {
                setPrices(data.records);
            } else {
                setError("Failed to load market prices.");
            }
        } catch (err) {
            setError("Unable to connect to market service. Please ensure backend is running.");
        } finally {
            setLoading(false);
        }
    };

    const handleSmartSearch = () => {
        if (isSmartSearchActive) {
            // Reset filters
            setSelectedLocation("All Mandis");
            setSortBy("default");
            setIsSmartSearchActive(false);
        } else {
            // "Smart" logic: Just an example, maybe filter for specific high-value crops
            // For live data, we might need more complex logic on the API side
            setSortBy("priceHigh");
            setIsSmartSearchActive(true);
        }
    };

    // Filtering and Sorting Logic (Client-side for now)
    const filteredAndSortedCrops = useMemo(() => {
        let result = prices.map((record, index) => ({
            id: index,
            name: record.commodity,
            price: record.modal_price,
            unit: "quintal", // API usually returns per quintal
            trend: "stable", // API doesn't give trend, default to stable
            change: 0,
            category: "General", // API gives 'variety' or can map manually
            location: `${record.market}, ${record.district}, ${record.state}`,
            updatedAt: record.arrival_date
        })).filter(crop => {
            const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                crop.location.toLowerCase().includes(searchQuery.toLowerCase());
            // const matchesCategory = selectedCategory === "All" || crop.category === selectedCategory; 
            // Note: Category mapping would need a helper function as API doesn't give 'Grains', 'Vegetables' directly

            const matchesLocation = selectedLocation === "All Mandis" || crop.location.includes(selectedLocation);

            return matchesSearch && matchesLocation;
        });

        if (sortBy === "priceHigh") {
            result.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
        } else if (sortBy === "priceLow") {
            result.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
        }

        return result;
    }, [prices, searchQuery, selectedCategory, selectedLocation, sortBy]);

    // Extract unique locations for filter dropdown
    const uniqueLocations = useMemo(() => {
        const locs = new Set(prices.map(p => p.market));
        return Array.from(locs);
    }, [prices]);

    return (
        <div className="p-4 md:p-6 pb-24 space-y-6">
            <PriceTrendModal
                isOpen={!!selectedCrop}
                onClose={() => setSelectedCrop(null)}
                crop={selectedCrop}
            />

            {/* Header */}
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <Link href="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Market Prices</h1>
                        <p className="text-sm text-gray-500">Live rates from government mandis</p>
                    </div>
                </div>
                <button
                    onClick={fetchPrices}
                    disabled={loading}
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
                >
                    <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                </button>
            </div>

            {/* Smart Search & Filter Section */}
            <div className="space-y-4">
                {/* Smart Search Bar */}
                <div className="relative flex items-center gap-2">
                    <div className="relative flex-1">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                            <Search className="w-5 h-5" />
                        </div>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search for crops, mandis..."
                            className="w-full bg-white border border-gray-200 rounded-xl pl-12 pr-12 py-4 text-gray-700 outline-none focus:ring-2 focus:ring-green-500 shadow-sm text-lg transition-all"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery("")}
                                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                    <button
                        onClick={handleSmartSearch}
                        className={`px-6 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg transition-all transform active:scale-95 ${isSmartSearchActive
                            ? 'bg-red-50 text-red-600 border border-red-100 hover:bg-red-100'
                            : 'bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white shadow-green-200'
                            }`}
                    >
                        {isSmartSearchActive ? <X className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                        <span className="hidden md:inline">{isSmartSearchActive ? 'Clear Smart Search' : 'Smart Search'}</span>
                    </button>
                </div>

                {/* Filters Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {/* Select Market - Dynamic now */}
                    <div className="flex-1">
                        <select
                            value={selectedLocation}
                            onChange={(e) => setSelectedLocation(e.target.value)}
                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-700 outline-none focus:ring-2 focus:ring-green-500 appearance-none shadow-sm cursor-pointer"
                            style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23131313%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '0.8em' }}
                        >
                            <option value="All Mandis">All Markets</option>
                            {uniqueLocations.map(loc => (
                                <option key={loc} value={loc}>{loc}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Results List */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-gray-500 mt-4">Fetching live prices...</p>
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center justify-center py-20 text-red-500">
                        <AlertCircle className="w-12 h-12 mb-2" />
                        <p>{error}</p>
                        <button onClick={fetchPrices} className="mt-4 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200">
                            Try Again
                        </button>
                    </div>
                ) : filteredAndSortedCrops.length > 0 ? (
                    <div>
                        {filteredAndSortedCrops.map((crop) => (
                            <CropPriceRow
                                key={`${crop.id}-${crop.location}`}
                                name={crop.name}
                                price={crop.price}
                                unit={crop.unit}
                                trend={crop.trend as any}
                                change={crop.change}
                                location={crop.location}
                                updatedAt={crop.updatedAt}
                                onClick={() => setSelectedCrop(crop)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                        <span className="text-4xl mb-2">🌾</span>
                        <p>No crops found matching your filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
