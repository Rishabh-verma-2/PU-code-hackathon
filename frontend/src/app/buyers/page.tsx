"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

// Mock Data
const BUYERS_LIST = [
    { id: 1, company: "FreshMart Retail", location: "Bangalore, KA", requirements: ["Wheat", "Tomato"], volume: "10 Tons/month", type: "Retail Chain", verified: true, image: "/avatars/buyer1.png", rating: 4.9 },
    { id: 2, company: "AgriExport Global", location: "Mumbai, MH", requirements: ["Basmati Rice", "Soybean"], volume: "500 Tons/year", type: "Exporter", verified: true, image: "/avatars/buyer2.png", rating: 4.8 },
    { id: 3, company: "Pioneer Food Labs", location: "Hyderabad, TS", requirements: ["Maize", "Corn"], volume: "5 Tons/batch", type: "Food Processor", verified: true, image: "/avatars/buyer3.png", rating: 4.7 },
    { id: 4, company: "Nature's Basket", location: "Delhi, DL", requirements: ["Exotic Fruits"], volume: "Weekly Supply", type: "Gourmet Store", verified: false, image: "/avatars/buyer4.png", rating: 4.6 },
    { id: 5, company: "GreenEarth Organics", location: "Pune, MH", requirements: ["Organic Veg"], volume: "2 Tons/day", type: "Wholesaler", verified: true, image: "/avatars/buyer5.png", rating: 4.9 },
    { id: 6, company: "Daily Bread Flour", location: "Chennai, TN", requirements: ["Wheat", "Millet"], volume: "20 Tons/month", type: "Mill", verified: true, image: "/avatars/buyer6.png", rating: 4.5 },
];

const FILTERS = ["All", "Retailers", "Exporters", "Wholesalers", "Processors", "Mills"];

export default function BuyersPage() {
    const { t } = useLanguage();
    const [activeFilter, setActiveFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredBuyers = BUYERS_LIST.filter(buyer => {
        const matchesFilter = activeFilter === "All" ||
            (activeFilter === "Retailers" && (buyer.type === "Retail Chain" || buyer.type === "Gourmet Store")) ||
            (activeFilter === "Exporters" && buyer.type === "Exporter") ||
            (activeFilter === "Wholesalers" && buyer.type === "Wholesaler") ||
            (activeFilter === "Processors" && buyer.type === "Food Processor") ||
            (activeFilter === "Mills" && buyer.type === "Mill");

        const matchesSearch = buyer.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
            buyer.requirements.some(r => r.toLowerCase().includes(searchQuery.toLowerCase())) ||
            buyer.location.toLowerCase().includes(searchQuery.toLowerCase());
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
                <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-blue-50/80 to-transparent -z-10"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-200/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-sm font-bold mb-6 tracking-wide uppercase">
                        {t("listing.b2b")}
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                        {t("listing.connectBulk")} <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">{t("listing.verifiedBuyers")}</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                        {t("listing.buyerDesc")}
                    </p>

                    {/* SEARCH BAR */}
                    <div className="max-w-3xl mx-auto relative group z-20">
                        <div className="absolute -inset-1 bg-linear-to-r from-blue-400 to-indigo-600 rounded-full opacity-25 group-hover:opacity-50 blur transition duration-200"></div>
                        <div className="relative flex items-center bg-white rounded-full shadow-2xl p-2">
                            <div className="pl-4 md:pl-6 text-gray-400">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            </div>
                            <input
                                type="text"
                                placeholder={t("listing.searchBuyer")}
                                className="w-full p-3 md:p-4 text-gray-700 bg-transparent text-base md:text-lg focus:outline-none placeholder-gray-400 font-medium"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold transition-all transform active:scale-95">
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
                                        ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200"
                                        : "bg-white text-gray-600 border-gray-200 hover:border-blue-400 hover:text-blue-600"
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
                        {t("listing.showing")} <span className="text-blue-600">"{getFilterLabel(activeFilter)}"</span>
                    </h2>
                    <span className="text-gray-500 font-medium">{filteredBuyers.length} {t("listing.buyersFound")}</span>
                </div>

                {filteredBuyers.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {filteredBuyers.map((buyer) => (
                            <div key={buyer.id} className="group bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50 hover:shadow-2xl hover:border-blue-100 hover:-translate-y-1 transition-all duration-300">
                                {/* Card Header */}
                                <div className="flex items-start justify-between mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-full bg-linear-to-br from-blue-100 to-indigo-50 flex items-center justify-center text-blue-700 font-bold text-xl border-2 border-white shadow-sm shrink-0">
                                            {buyer.company[0]}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-lg font-bold text-gray-900 leading-tight line-clamp-1">{buyer.company}</h3>
                                                {buyer.verified && (
                                                    <span className="inline-flex w-fit text-blue-500 bg-blue-50 rounded-full p-0.5" title={t("listing.verifiedBuyer")}>
                                                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" /></svg>
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-gray-400 text-xs font-medium flex items-center gap-1 mt-0.5 line-clamp-1">
                                                {buyer.location}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="bg-blue-50 px-2 py-1 rounded-lg flex items-center gap-1 border border-blue-100">
                                        <span className="text-xs font-bold text-blue-700">{buyer.type}</span>
                                    </div>
                                </div>

                                {/* Requirement Details */}
                                <div className="bg-gray-50/80 rounded-2xl p-4 mb-6 border border-gray-100">
                                    <div className="mb-4">
                                        <span className="text-[10px] uppercase text-gray-400 font-bold tracking-wider block mb-2">{t("listing.requirements")}</span>
                                        <div className="flex flex-wrap gap-2">
                                            {buyer.requirements.map((req, i) => (
                                                <span key={i} className="px-2 py-1 bg-white border border-gray-200 rounded text-xs font-bold text-gray-700 shadow-sm">
                                                    {req}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-center pt-3 border-t border-gray-200/50">
                                        <span className="text-gray-500 font-medium text-sm">{t("listing.volume")}:</span>
                                        <span className="text-gray-900 font-bold">{buyer.volume}</span>
                                    </div>
                                </div>

                                {/* Action Button */}
                                <Link href="/login" className="w-full py-3.5 bg-green-600 text-white md:bg-white md:text-gray-700 font-bold rounded-xl border-2 border-green-600 md:border-gray-100 group-hover:border-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-300 flex items-center justify-center gap-2 text-sm">
                                    <span>{t("listing.loginQuote")}</span>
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
                        <h3 className="text-xl font-bold text-gray-900">{t("listing.noBuyers")}</h3>
                        <p className="text-gray-500">{t("listing.adjustFilters")}</p>
                        <button
                            onClick={() => { setActiveFilter("All"); setSearchQuery(""); }}
                            className="mt-4 text-blue-600 font-bold hover:underline"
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
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            </div>
                            <h3 className="font-bold text-xl text-gray-900 mb-2">{t("trust.verifiedComp")}</h3>
                            <p className="text-gray-500">{t("trust.verifiedCompDesc")}</p>
                        </div>
                        <div className="p-6">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            </div>
                            <h3 className="font-bold text-xl text-gray-900 mb-2">{t("trust.paymentSec")}</h3>
                            <p className="text-gray-500">{t("trust.paymentSecDesc")}</p>
                        </div>
                        <div className="p-6">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                            </div>
                            <h3 className="font-bold text-xl text-gray-900 mb-2">{t("trust.logistics")}</h3>
                            <p className="text-gray-500">{t("trust.logisticsDesc")}</p>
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
