"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import CropPriceRow from "@/components/dashboard/farmer/CropPriceRow";
import PriceTrendModal from "@/components/dashboard/farmer/PriceTrendModal";
import { Search, Filter, X, RefreshCw, AlertCircle, MapPin, CheckCircle2 } from "lucide-react";
import { mandiService, MandiRecord } from "@/services/mandiService";
import CustomSelect from "@/components/CustomSelect";

interface SharedMarketPricesProps {
    backLink: string;
    userType?: "farmer" | "buyer";
}

export default function SharedMarketPrices({ backLink, userType = "farmer" }: SharedMarketPricesProps) {
    const [selectedCrop, setSelectedCrop] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [isSmartSearchActive, setIsSmartSearchActive] = useState(false);

    // Theme Colors based on userType
    const theme = userType === "buyer" ? {
        primary: "blue",
        gradientStart: "from-blue-600",
        gradientEnd: "to-blue-600",
        bgLight: "bg-blue-50",
        bgActive: "bg-blue-100",
        textActive: "text-blue-800",
        borderActive: "border-blue-500",
        buttonActive: "bg-blue-100 text-blue-800 border-2 border-blue-500",
        buttonInactive: "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-blue-200 hover:shadow-blue-300",
        filterActive: "bg-blue-50 border-blue-200 text-blue-700",
        spinnerBorder: "border-blue-600",
        iconColor: "text-blue-600"
    } : {
        primary: "green",
        gradientStart: "from-green-600",
        gradientEnd: "to-emerald-600",
        bgLight: "bg-green-50",
        bgActive: "bg-green-100",
        textActive: "text-green-800",
        borderActive: "border-green-500",
        buttonActive: "bg-green-100 text-green-800 border-2 border-green-500",
        buttonInactive: "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-green-200 hover:shadow-green-300",
        filterActive: "bg-green-50 border-green-200 text-green-700",
        spinnerBorder: "border-green-600",
        iconColor: "text-green-600"
    };

    // Advanced Filters State
    const [showFilters, setShowFilters] = useState(false);
    const [selectedState, setSelectedState] = useState("All");
    const [selectedDistrict, setSelectedDistrict] = useState("All");
    const [selectedMandi, setSelectedMandi] = useState("All");
    const [selectedCommodity, setSelectedCommodity] = useState("All");
    const [filterOptions, setFilterOptions] = useState({
        states: ["All"],
        districts: ["All"],
        mandis: ["All"],
        commodities: ["All"]
    });

    // Live Data State
    const [prices, setPrices] = useState<MandiRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [totalCount, setTotalCount] = useState(0);
    const [lastUpdated, setLastUpdated] = useState<string | null>(null);

    // Initial Data Fetch
    useEffect(() => {
        fetchPrices();
    }, []);

    // Load Filter Options (Cascading)
    useEffect(() => {
        const loadFilters = async () => {
            const filters = {
                state: selectedState,
                district: selectedDistrict,
                mandi: selectedMandi,
                commodity: selectedCommodity
            };
            const data = await mandiService.getFilterOptions(filters);
            if (data && data.filters) {
                setFilterOptions({
                    states: data.filters.states,
                    districts: data.filters.districts,
                    mandis: data.filters.mandis,
                    commodities: data.filters.commodities
                });
            }
        };
        loadFilters();
    }, [selectedState, selectedDistrict, selectedMandi, selectedCommodity]);


    // Debounce Search & Filter Changes
    useEffect(() => {
        const timer = setTimeout(() => {
            fetchPrices();
        }, 300);
        return () => clearTimeout(timer);
    }, [searchQuery, selectedState, selectedDistrict, selectedMandi, selectedCommodity, isSmartSearchActive]);


    const fetchPrices = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await mandiService.getPrices(100, 0, {
                state: selectedState,
                district: selectedDistrict,
                mandi: selectedMandi,
                commodity: selectedCommodity,
                search: searchQuery
            });

            if (data.success) {
                setPrices(data.records);
                setTotalCount(data.count);
                if (data.records && data.records.length > 0) {
                    setLastUpdated(data.records[0].arrival_date);
                }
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
        // "Green/Blue Magical Button": Auto-filter for "My Mandi"
        if (isSmartSearchActive) {
            // Toggle OFF: Reset filters
            setSelectedState("All");
            setSelectedDistrict("All");
            setSelectedMandi("All");
            setIsSmartSearchActive(false);
        } else {
            // Toggle ON: Apply User Filters
            setSelectedState("Maharashtra");
            setSelectedDistrict("Pune");
            setIsSmartSearchActive(true);
        }
    };

    // Mapped Data for UI
    const displayedCrops = prices.map((record, index) => {
        // Trend Logic
        const min = parseFloat(record.min_price);
        const max = parseFloat(record.max_price);
        const modal = parseFloat(record.modal_price);
        let trend = "stable";
        let change = 0;

        if (max > min) {
            const range = max - min;
            const pos = (modal - min) / range;
            if (pos > 0.7) { trend = "up"; change = 2.5; } // Mock change %
            else if (pos < 0.3) { trend = "down"; change = -1.2; }
        }

        return {
            id: index,
            name: record.commodity,
            price: record.modal_price,
            unit: "quintal",
            trend: trend,
            change: change,
            category: record.variety || "General",
            location: `${record.market}, ${record.district}`,
            state: record.state,
            updatedAt: record.arrival_date
        };
    });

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
                    <Link href={backLink} className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Market Prices</h1>
                        <p className="text-sm text-gray-500 flex items-center gap-2">
                            <span>Live rates from government mandis</span>
                            {lastUpdated && (
                                <>
                                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                    <span className={`font-medium ${theme.textActive}`}>Updated {lastUpdated}</span>
                                </>
                            )}
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => fetchPrices()}
                    disabled={loading}
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
                >
                    <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                </button>
            </div>

            {/* Smart Search & Filter Section */}
            <div className="space-y-4">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search Bar */}
                    <div className="relative flex-1">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                            <Search className="w-5 h-5" />
                        </div>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search for crops, mandis..."
                            className={`w-full bg-white border border-gray-200 rounded-xl pl-12 pr-12 py-3 md:py-4 text-gray-700 outline-none focus:ring-2 focus:ring-${theme.primary}-500 shadow-sm transition-all`}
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

                    {/* Toggle Filters Button */}
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`px-4 py-3 md:py-4 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${showFilters ? theme.filterActive : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        <Filter className="w-5 h-5" />
                        <span>Filters</span>
                    </button>

                    {/* My Mandi (Magical Button) */}
                    <button
                        onClick={handleSmartSearch}
                        className={`px-6 py-3 md:py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all transform active:scale-95 ${isSmartSearchActive
                            ? theme.buttonActive
                            : theme.buttonInactive
                            }`}
                    >
                        {isSmartSearchActive ? <CheckCircle2 className="w-5 h-5" /> : <MapPin className="w-5 h-5" />}
                        <span className="whitespace-nowrap">{isSmartSearchActive ? 'My Mandi Active' : 'My Mandi Prices'}</span>
                    </button>
                </div>

                {/* Advanced Filters Drawer */}
                {showFilters && (
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm animate-in fade-in slide-in-from-top-4 duration-300 ease-out">
                        <div className="grid grid-cols-2 gap-4">
                            <CustomSelect
                                label="Commodity"
                                options={filterOptions.commodities}
                                value={selectedCommodity}
                                onChange={setSelectedCommodity}
                                searchable
                                color={userType === 'buyer' ? 'blue' : 'green'}
                            />
                            <CustomSelect
                                label="State"
                                options={filterOptions.states}
                                value={selectedState}
                                onChange={setSelectedState}
                                searchable
                                color={userType === 'buyer' ? 'blue' : 'green'}
                            />
                            <CustomSelect
                                label="District"
                                options={filterOptions.districts}
                                value={selectedDistrict}
                                onChange={setSelectedDistrict}
                                searchable
                                color={userType === 'buyer' ? 'blue' : 'green'}
                            />
                            <CustomSelect
                                label="Mandi"
                                options={filterOptions.mandis}
                                value={selectedMandi}
                                onChange={setSelectedMandi}
                                searchable
                                color={userType === 'buyer' ? 'blue' : 'green'}
                            />
                        </div>
                        <div className="flex justify-end mt-4">
                            <button
                                onClick={() => {
                                    setSelectedState("All");
                                    setSelectedDistrict("All");
                                    setSelectedMandi("All");
                                    setSelectedCommodity("All");
                                    setSearchQuery("");
                                }}
                                className="text-sm text-gray-500 hover:text-red-500 font-medium px-3 py-1"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Results List */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className={`w-12 h-12 border-4 ${theme.spinnerBorder} border-t-transparent rounded-full animate-spin`}></div>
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
                ) : displayedCrops.length > 0 ? (
                    <div>
                        {displayedCrops.map((crop) => (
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
                        {isSmartSearchActive && (
                            <p className="text-sm mt-2 text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full">
                                Try clearing "My Mandi" filter to see more results.
                            </p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
