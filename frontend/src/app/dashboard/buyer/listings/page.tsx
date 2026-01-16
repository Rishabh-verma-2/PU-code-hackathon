"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Filter, X, ArrowUpDown } from "lucide-react";
import ListingCard from "@/components/dashboard/buyer/ListingCard";
import { ALL_LISTINGS } from "@/lib/mockData";

export default function BuyerListingsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedLocation, setSelectedLocation] = useState("All Locations");
    const [sortBy, setSortBy] = useState("newest");


    // Filter Logic
    const filteredListings = useMemo(() => {
        let result = ALL_LISTINGS.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.variety.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
            const matchesLocation = selectedLocation === "All Locations" || item.location.includes(selectedLocation); // Simple check
            return matchesSearch && matchesCategory && matchesLocation;
        });

        // Sorting Logic
        if (sortBy === "priceLowHigh") {
            result.sort((a, b) => parseInt(a.price.replace(/,/g, '')) - parseInt(b.price.replace(/,/g, '')));
        } else if (sortBy === "priceHighLow") {
            result.sort((a, b) => parseInt(b.price.replace(/,/g, '')) - parseInt(a.price.replace(/,/g, '')));
        } else if (sortBy === "nearest") {
            result.sort((a, b) => a.distance - b.distance);
        } else if (sortBy === "highestRated") {
            result.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === "newest") {
            // Assuming IDs somewhat reflect newness for mock, or we could parse dates
            result.sort((a, b) => b.id - a.id);
        }

        return result;
    }, [searchQuery, selectedCategory, selectedLocation, sortBy]);

    return (
        <div className="p-4 md:p-6 pb-24 space-y-6">
            {/* Header */}
            <div className="flex items-center gap-3">
                <Link href="/dashboard/buyer" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Browse Listings</h1>
                    <p className="text-sm text-gray-500">Find the best crops from trusted sellers</p>
                </div>
            </div>

            {/* Search & Filters */}
            <div className="space-y-4">
                <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        <Search className="w-5 h-5" />
                    </div>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search for crops (e.g., 'Wheat', 'Onion')..."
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

                <div className="grid grid-cols-2 md:flex md:flex-wrap gap-3">
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 outline-none focus:border-blue-500 shadow-sm w-full md:w-auto md:min-w-[140px]"
                    >
                        <option value="All">Categories</option>
                        <option value="Grains">Grains</option>
                        <option value="Vegetables">Vegetables</option>
                        <option value="Pulses">Pulses</option>
                        <option value="Commercial">Commercial</option>
                    </select>

                    <select
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                        className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 outline-none focus:border-blue-500 shadow-sm w-full md:w-auto md:min-w-[140px]"
                    >
                        <option value="All Locations">Locations</option>
                        <option value="MP">Madhya Pradesh</option>
                        <option value="MH">Maharashtra</option>
                        <option value="PB">Punjab</option>
                        <option value="RJ">Rajasthan</option>
                    </select>

                    <div className="relative col-span-2 md:col-span-1 md:w-auto">
                        <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="w-full bg-blue-50 border border-blue-100 rounded-lg pl-9 pr-4 py-2 text-sm font-bold text-blue-700 outline-none focus:ring-2 focus:ring-blue-500 shadow-sm cursor-pointer appearance-none md:min-w-[160px]"
                        >
                            <option value="newest">Newest First</option>
                            <option value="priceLowHigh">Price: Low to High</option>
                            <option value="priceHighLow">Price: High to Low</option>
                            <option value="nearest">Nearest Sellers</option>
                            <option value="highestRated">Highest Rated</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Listings Grid */}
            {filteredListings.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filteredListings.map((item) => (
                        <ListingCard key={item.id} listing={item} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                    <span className="text-4xl mb-2">📦</span>
                    <p>No listings found.</p>
                </div>
            )}
        </div>
    );
}
