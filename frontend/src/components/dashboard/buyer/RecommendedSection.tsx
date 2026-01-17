"use client";

import { Sparkles, TrendingDown, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function RecommendedSection() {
    return (
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl border border-blue-100 p-4 md:p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <h2 className="text-lg font-bold text-gray-900">Recommended for You</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Recommendation Card 1: Price Drop */}
                <Link href="/dashboard/prices?source=buyer">
                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group h-full flex flex-col">
                        <div className="flex items-start justify-between mb-2">
                            <div className="bg-green-100 p-2 rounded-full">
                                <TrendingDown className="w-5 h-5 text-green-600" />
                            </div>
                            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wide">Price Trend Alert</span>
                        </div>

                        <h3 className="text-gray-900 font-bold mb-1 group-hover:text-blue-600 transition-colors">Tomato prices dropping</h3>
                        <p className="text-sm text-gray-500 mb-3">Prices have dropped by 15% in your local mandi area today.</p>

                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
                            <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded">Based on watched items</span>
                            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-blue-500 transition-colors" />
                        </div>
                    </div>
                </Link>

                {/* Recommendation Card 2: Quality/Location */}
                <Link href="/dashboard/buyer/listings">
                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group h-full flex flex-col">
                        <div className="flex items-start justify-between mb-2">
                            <div className="bg-amber-100 p-2 rounded-full">
                                <MapPin className="w-5 h-5 text-amber-600" />
                            </div>
                            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wide">Nearby Discovery</span>
                        </div>

                        <h3 className="text-gray-900 font-bold mb-1 group-hover:text-blue-600 transition-colors">High quality Wheat available</h3>
                        <p className="text-sm text-gray-500 mb-3">Premium Sharbati Wheat listed by a top-rated seller in Honeypur (5km away).</p>

                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
                            <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded">Based on previous purchases</span>
                            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-blue-500 transition-colors" />
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
}
