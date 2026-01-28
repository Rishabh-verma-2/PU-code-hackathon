"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { listingService } from "@/services/listingService";
import { Loader2 } from "lucide-react";

const FILTERS = ["All", "Wheat", "Rice", "Onion", "Soybean", "Potato", "Mustard"];

export default function SellersPage() {
    const { t } = useLanguage();
    const [activeFilter, setActiveFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [listings, setListings] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchListings = async () => {
            try {
                // Try fetch. If 401, mock/public might need adjustment but assuming OK for now.
                const response = await listingService.getAllListings();
                if (response.success && Array.isArray(response.data)) {
                    setListings(response.data);
                }
            } catch (error) {
                console.error("Failed to fetch listings", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchListings();
    }, []);

    const filteredSellers = listings.filter(item => {
        // Map listing fields to search/filter
        const crop = item.commodity || "";
        const name = item.farmer?.name || "Farmer";

        let location = "";
        if (typeof item.farmer?.location === 'string') {
            location = item.farmer.location;
        } else if (item.farmer?.location?.state || item.farmer?.location?.district) {
            location = `${item.farmer.location.district || ''}, ${item.farmer.location.state || ''}`;
        }

        const matchesFilter = activeFilter === "All" || crop.toLowerCase().includes(activeFilter.toLowerCase());
        const matchesSearch = crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
            name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            location.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    // Helper to get translated filter label
    const getFilterLabel = (filter: string) => {
        // @ts-ignore
        return t(`listing.filter.${filter.toLowerCase()}`) || filter;
    };

    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* HERO SECTION */}
            <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-green-50/80 to-transparent -z-10"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-200/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block py-1 px-3 rounded-full bg-green-100 text-green-700 text-sm font-bold mb-6 tracking-wide uppercase">
                        {t("listing.directFarm")}
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-green-950 mb-6 tracking-tight leading-tight">
                        {t("listing.findVerified")} <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-green-600 to-green-400">{t("listing.cropSellers")}</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                        {t("listing.sellerDesc")}
                    </p>

                    {/* SEARCH BAR */}
                    <div className="max-w-3xl mx-auto relative group z-20">
                        <div className="absolute -inset-1 bg-linear-to-r from-green-400 to-emerald-600 rounded-full opacity-25 group-hover:opacity-50 blur transition duration-200"></div>
                        <div className="relative flex items-center bg-white rounded-full shadow-2xl p-2">
                            <div className="pl-4 md:pl-6 text-gray-400">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            </div>
                            <input
                                type="text"
                                placeholder={t("listing.searchSeller")}
                                className="w-full p-3 md:p-4 text-gray-700 bg-transparent text-base md:text-lg focus:outline-none placeholder-gray-400 font-medium"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button className="hidden md:block bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-bold transition-all transform active:scale-95">
                                {t("listing.search")}
                            </button>
                        </div>
                    </div>

                    {/* FILTER CHIPS */}
                    <div className="mt-10 overflow-x-auto pb-4 scrollbar-hide">
                        <div className="flex justify-center gap-3 min-w-max px-4">
                            {FILTERS.map((filter) => (
                                <button
                                    key={filter}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all border ${activeFilter === filter
                                        ? "bg-green-600 text-white border-green-600 shadow-lg shadow-green-200"
                                        : "bg-white text-gray-600 border-gray-200 hover:border-green-400 hover:text-green-600"
                                        }`}
                                >
                                    {getFilterLabel(filter)}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* LISTINGS SECTION */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-0">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">
                        {t("listing.showing")} <span className="text-green-600">"{getFilterLabel(activeFilter)}"</span>
                    </h2>
                    <span className="text-gray-500 font-medium">{filteredSellers.length} {t("listing.sellersFound")}</span>
                </div>

                {isLoading ? (
                    <div className="py-20 flex justify-center text-green-600">
                        <Loader2 className="w-10 h-10 animate-spin" />
                    </div>
                ) : filteredSellers.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {filteredSellers.map((seller, index) => (
                            <div key={seller._id || index} className="group bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50 hover:shadow-2xl hover:border-green-100 hover:-translate-y-1 transition-all duration-300">
                                {/* Card Header */}
                                <div className="flex items-start justify-between mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-full bg-linear-to-br from-green-100 to-emerald-50 flex items-center justify-center text-green-700 font-bold text-xl border-2 border-white shadow-sm shrink-0 overflow-hidden relative">
                                            {seller.farmer?.profilePicture ? (
                                                <Image
                                                    src={seller.farmer.profilePicture}
                                                    alt={seller.farmer.name || "Farmer"}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                seller.farmer?.name?.[0] || "F"
                                            )}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-lg font-bold text-gray-900 leading-tight line-clamp-1">{seller.farmer?.name || "Farmer"}</h3>
                                                {/* Verified badge placeholder logic */}
                                                {(seller.farmer?.isVerified) && (
                                                    <span className="inline-flex w-fit text-green-500 bg-green-50 rounded-full p-0.5" title={t("listing.verifiedSeller")}>
                                                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" /></svg>
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-gray-400 text-xs font-medium flex items-center gap-1 mt-0.5 line-clamp-1">
                                                {typeof seller.farmer?.location === 'object'
                                                    ? `${seller.farmer.location.district || ''}, ${seller.farmer.location.state || ''}`
                                                    : seller.farmer?.location || "Location Hidden"}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="bg-yellow-50 px-2 py-1 rounded-lg flex items-center gap-1 border border-yellow-100">
                                        <svg className="w-3.5 h-3.5 text-yellow-500 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.603-.921 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                        <span className="text-xs font-bold text-gray-700">4.5</span>
                                    </div>
                                </div>

                                {/* Crop Details */}
                                <div className="bg-gray-50/80 rounded-2xl p-4 mb-6 grid grid-cols-2 gap-4 border border-gray-100">
                                    <div className="col-span-2 flex justify-between items-center pb-2 border-b border-gray-200/50">
                                        <span className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">{t("listing.cropType")}</span>
                                        <span className="text-gray-800 font-bold text-base">{seller.commodity}</span>
                                    </div>
                                    <div className="col-span-2 flex justify-between items-center pb-2 border-b border-gray-200/50">
                                        <span className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">{t("listing.quality")}</span>
                                        <span className="text-indigo-600 font-bold text-sm bg-indigo-50 px-2 py-0.5 rounded">{seller.qualityGrade}</span>
                                    </div>
                                    <div>
                                        <span className="text-[10px] uppercase text-gray-400 font-bold tracking-wider block">{t("listing.price")}</span>
                                        <p className="text-green-600 font-bold text-lg">₹{seller.pricePerUnit}/{seller.unit}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-[10px] uppercase text-gray-400 font-bold tracking-wider block">{t("listing.qty")}</span>
                                        <p className="text-gray-900 font-bold text-base">{seller.quantity} {seller.unit}</p>
                                    </div>
                                </div>

                                {/* Action Button */}
                                <Link href={"/login"} className="w-full py-3.5 bg-green-600 text-white md:bg-white md:text-gray-700 font-bold rounded-xl border-2 border-green-600 md:border-gray-100 group-hover:border-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-300 flex items-center justify-center gap-2 text-sm">
                                    <span>{t("listing.loginContact")}</span>
                                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                </Link>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">{t("listing.noSellers")}</h3>
                        <p className="text-gray-500">{t("listing.adjustFilters")}</p>
                        <button
                            onClick={() => { setActiveFilter("All"); setSearchQuery(""); }}
                            className="mt-4 text-green-600 font-bold hover:underline"
                        >
                            {t("listing.resetFilters")}
                        </button>
                    </div>
                )}
            </div>

            {/* TRUST SECTION */}
            <div className="bg-white pb-16 pt-8 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="p-6">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            </div>
                            <h3 className="font-bold text-xl text-gray-900 mb-2">{t("trust.verifiedFarmers")}</h3>
                            <p className="text-gray-500">{t("trust.verifiedFarmersDesc")}</p>
                        </div>
                        <div className="p-6">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            </div>
                            <h3 className="font-bold text-xl text-gray-900 mb-2">{t("trust.fairPrice")}</h3>
                            <p className="text-gray-500">{t("trust.fairPriceDesc")}</p>
                        </div>
                        <div className="p-6">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                            </div>
                            <h3 className="font-bold text-xl text-gray-900 mb-2">{t("trust.directConn")}</h3>
                            <p className="text-gray-500">{t("trust.directConnDesc")}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-0">
                <Footer />
            </div>
        </div>
    );
}
