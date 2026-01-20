"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Search, Filter, X, ArrowUpDown } from "lucide-react";
import ListingCard from "@/components/dashboard/buyer/ListingCard";
import { listingService } from "@/services/listingService";
import { mandiService } from "@/services/mandiService";
import { formatDistanceToNow } from "date-fns";
import ReusableDropdown from "@/components/common/ReusableDropdown";

export default function BuyerListingsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All Categories");
    const [selectedLocation, setSelectedLocation] = useState("All Locations");
    const [sortBy, setSortBy] = useState("newest");
    const [listings, setListings] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filterOptions, setFilterOptions] = useState<{
        commodities: string[];
        states: string[];
    }>({ commodities: [], states: [] });

    useEffect(() => {
        const fetchFilters = async () => {
            const data = await mandiService.getFilterOptions();
            if (data && data.filters) {
                setFilterOptions({
                    commodities: data.filters.commodities || [],
                    states: data.filters.states || []
                });
            }
        };

        const fetchListings = async () => {
            try {
                const response = await listingService.getAllListings();
                if (response.success && Array.isArray(response.data)) {
                    // Map API data to ListingCard format
                    const mappedListings = response.data.map((item: any) => ({
                        id: item._id,
                        name: item.commodity,
                        variety: item.variety,
                        price: item.pricePerUnit,
                        unit: item.unit,
                        quantity: item.quantity,
                        seller: item.farmer?.name || "Verified Farmer",
                        location: item.location || "Location not specified",
                        category: item.category || "Vegetables", // Fallback if not in API
                        image: item.images?.[0] || "/placeholder-crop.jpg", // Fallback image
                        postedAt: item.createdAt ? formatDistanceToNow(new Date(item.createdAt), { addSuffix: true }) : "Recently",
                        status: "Active", // Default status
                        verified: item.farmer?.isVerified || false,
                        rawCreatedAt: item.createdAt // For sorting
                    }));
                    setListings(mappedListings);
                }
            } catch (error) {
                console.error("Failed to load listings", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchFilters();
        fetchListings();
    }, []);

    // Filter Logic
    const filteredListings = useMemo(() => {
        let result = listings.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.variety.toLowerCase().includes(searchQuery.toLowerCase());
            // Improved Category Matching: Check if item.name (commodity) is selected if category is not distinct
            const matchesCategory = selectedCategory === "All Categories" ||
                item.category === selectedCategory ||
                item.name === selectedCategory;

            // Improved Location Matching: Check if state is selected
            const matchesLocation = selectedLocation === "All Locations" ||
                item.location.includes(selectedLocation);

            return matchesSearch && matchesCategory && matchesLocation;
        });

        // Sorting Logic
        if (sortBy === "priceLowHigh") {
            result.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
        } else if (sortBy === "priceHighLow") {
            result.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
        } else if (sortBy === "nearest") {
            // Placeholder for now as we don't have distance
            result.sort((a, b) => a.id.localeCompare(b.id));
        } else if (sortBy === "highestRated") {
            // Placeholder for now
            result.sort((a, b) => a.id.localeCompare(b.id));
        } else if (sortBy === "newest") {
            result.sort((a, b) => new Date(b.rawCreatedAt).getTime() - new Date(a.rawCreatedAt).getTime());
        }

        return result;
    }, [searchQuery, selectedCategory, selectedLocation, sortBy, listings]);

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
                    <ReusableDropdown
                        options={filterOptions.commodities}
                        value={selectedCategory}
                        onChange={setSelectedCategory}
                        placeholder="All Categories"
                        className="w-full md:w-auto md:min-w-[160px]"
                        icon={<Filter className="w-4 h-4" />}
                    />

                    <ReusableDropdown
                        options={filterOptions.states}
                        value={selectedLocation}
                        onChange={setSelectedLocation}
                        placeholder="All Locations"
                        className="w-full md:w-auto md:min-w-[160px]"
                        icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>}
                    />

                    <div className="relative col-span-2 md:col-span-1 md:w-auto">
                        <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 z-10 pointer-events-none" />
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
            {isLoading ? (
                <div className="flex justify-center items-center py-20">
                    <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
            ) : filteredListings.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filteredListings.map((item) => (
                        <ListingCard key={item.id} listing={item} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                    <span className="text-4xl mb-2">📦</span>
                    <p>No listings found matching your criteria.</p>
                </div>
            )}
        </div>
    );
}
