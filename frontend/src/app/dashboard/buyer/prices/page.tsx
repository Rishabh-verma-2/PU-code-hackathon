"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import CropPriceRow from "@/components/dashboard/buyer/CropPriceRow";
import PriceTrendModal from "@/components/dashboard/buyer/PriceTrendModal";
import { Search, Sparkles, Filter, X } from "lucide-react";

// Mock Data
const MOCK_CROPS = [
    { id: 1, name: "Wheat", price: "2,450", unit: "quintal", trend: "up", change: 1.2, category: "Grains", location: "Honeypur Mandi", updatedAt: "2 mins ago" },
    { id: 2, name: "Paddy", price: "3,800", unit: "quintal", trend: "stable", change: 0.0, category: "Grains", location: "Honeypur Mandi", updatedAt: "15 mins ago" },
    { id: 3, name: "Maize", price: "1,950", unit: "quintal", trend: "down", change: -0.8, category: "Grains", location: "Honeypur Mandi", updatedAt: "1 hour ago" },
    { id: 4, name: "Soybean", price: "4,200", unit: "quintal", trend: "up", change: 2.5, category: "Pulses", location: "Honeypur Mandi", updatedAt: "Just now" },
    { id: 5, name: "Tomato", price: "1,200", unit: "quintal", trend: "down", change: -5.4, category: "Vegetables", location: "District Market", updatedAt: "30 mins ago" },
    { id: 6, name: "Potato", price: "800", unit: "quintal", trend: "stable", change: 0.2, category: "Vegetables", location: "District Market", updatedAt: "45 mins ago" },
    { id: 7, name: "Mustard", price: "5,100", unit: "quintal", trend: "up", change: 1.8, category: "Pulses", location: "Honeypur Mandi", updatedAt: "2 hours ago" },
    { id: 8, name: "Onion", price: "2,500", unit: "quintal", trend: "up", change: 3.1, category: "Vegetables", location: "City Mandi", updatedAt: "10 mins ago" },
    { id: 9, name: "Cotton", price: "6,300", unit: "quintal", trend: "stable", change: -0.1, category: "Commercial", location: "Honeypur Mandi", updatedAt: "3 hours ago" },
    { id: 10, name: "Chana", price: "5,800", unit: "quintal", trend: "down", change: -1.5, category: "Pulses", location: "City Mandi", updatedAt: "5 hours ago" },
    // More Mock Data for Search Testing
    { id: 11, name: "Wheat", price: "2,550", unit: "quintal", trend: "up", change: 2.1, category: "Grains", location: "City Mandi", updatedAt: "5 mins ago" },
    { id: 12, name: "Wheat", price: "2,380", unit: "quintal", trend: "down", change: -0.5, category: "Grains", location: "District Market", updatedAt: "10 mins ago" },
    { id: 13, name: "Soybean", price: "4,350", unit: "quintal", trend: "up", change: 1.2, category: "Pulses", location: "City Mandi", updatedAt: "20 mins ago" },
    { id: 14, name: "Soybean", price: "4,100", unit: "quintal", trend: "stable", change: 0.0, category: "Pulses", location: "District Market", updatedAt: "1 hour ago" },
    { id: 15, name: "Tomato", price: "1,400", unit: "quintal", trend: "up", change: 5.5, category: "Vegetables", location: "Honeypur Mandi", updatedAt: "Just now" },
    { id: 16, name: "Onion", price: "2,800", unit: "quintal", trend: "up", change: 4.2, category: "Vegetables", location: "Honeypur Mandi", updatedAt: "15 mins ago" },
];

export default function BuyerMarketPricesPage() {
    const [selectedCrop, setSelectedCrop] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedLocation, setSelectedLocation] = useState("All Mandis");
    const [sortBy, setSortBy] = useState("default");
    const [isSmartSearchActive, setIsSmartSearchActive] = useState(false);

    const handleSmartSearch = () => {
        if (isSmartSearchActive) {
            // Reset filters
            setSelectedLocation("All Mandis");
            setSortBy("default");
            setIsSmartSearchActive(false);
        } else {
            // "Smart" logic: Prioritize nearby (Honeypur Mandi) and High Prices
            setSelectedLocation("Honeypur Mandi");
            setSortBy("priceHigh");
            setIsSmartSearchActive(true);
        }
    };

    // Filtering and Sorting Logic
    const filteredAndSortedCrops = useMemo(() => {
        let result = MOCK_CROPS.filter(crop => {
            const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === "All" || crop.category === selectedCategory;
            const matchesLocation = selectedLocation === "All Mandis" || crop.location === selectedLocation;
            return matchesSearch && matchesCategory && matchesLocation;
        });

        if (sortBy === "priceHigh") {
            result.sort((a, b) => parseInt(b.price.replace(/,/g, '')) - parseInt(a.price.replace(/,/g, '')));
        } else if (sortBy === "priceLow") {
            result.sort((a, b) => parseInt(a.price.replace(/,/g, '')) - parseInt(b.price.replace(/,/g, '')));
        } else if (sortBy === "rising") {
            result = result.filter(c => c.trend === 'up');
        } else if (sortBy === "falling") {
            result = result.filter(c => c.trend === 'down');
        }

        return result;
    }, [searchQuery, selectedCategory, selectedLocation, sortBy]);

    return (
        <div className="p-4 md:p-6 pb-24 space-y-6">
            <PriceTrendModal
                isOpen={!!selectedCrop}
                onClose={() => setSelectedCrop(null)}
                crop={selectedCrop}
            />

            {/* Header */}
            <div className="flex items-center gap-3">
                <Link href="/dashboard/buyer" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Market Prices</h1>
                    <p className="text-sm text-gray-500">Live rates from your local mandis</p>
                </div>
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
                            placeholder="Search for crops, mandis, or categories..."
                            className="w-full bg-white border border-gray-200 rounded-xl pl-12 pr-12 py-4 text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 shadow-sm text-lg transition-all"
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
                            : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white shadow-blue-200'
                            }`}
                    >
                        {isSmartSearchActive ? <X className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                        <span className="hidden md:inline">{isSmartSearchActive ? 'Clear Smart Search' : 'Smart Search'}</span>
                    </button>
                    {/* Filter Toggle (Mobile) */}
                    <button className="md:hidden p-4 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50">
                        <Filter className="w-5 h-5" />
                    </button>
                </div>

                {/* Filters Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {/* Select Commodity */}
                    <div className="flex-1">
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 appearance-none shadow-sm cursor-pointer"
                            style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23131313%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '0.8em' }}
                        >
                            <option value="All">All Commodities</option>
                            <option value="Grains">Grains (Wheat, Paddy...)</option>
                            <option value="Vegetables">Vegetables (Tomato, Onion...)</option>
                            <option value="Pulses">Pulses (Soybean, Chana...)</option>
                        </select>
                    </div>

                    {/* Select State (Mock) */}
                    <div className="flex-1">
                        <select
                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 appearance-none shadow-sm cursor-pointer"
                            style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23131313%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '0.8em' }}
                        >
                            <option>All States</option>
                            <option>Punjab</option>
                            <option>Haryana</option>
                            <option>Uttar Pradesh</option>
                        </select>
                    </div>

                    {/* Select Market */}
                    <div className="flex-1">
                        <select
                            value={selectedLocation}
                            onChange={(e) => setSelectedLocation(e.target.value)}
                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 appearance-none shadow-sm cursor-pointer"
                            style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23131313%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '0.8em' }}
                        >
                            <option value="All Mandis">All Markets</option>
                            <option value="Honeypur Mandi">Honeypur Mandi</option>
                            <option value="District Market">District Market</option>
                            <option value="City Mandi">City Mandi</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Results List */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
                {filteredAndSortedCrops.length > 0 ? (
                    <div>
                        {filteredAndSortedCrops.map((crop) => (
                            <CropPriceRow
                                key={crop.id}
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
