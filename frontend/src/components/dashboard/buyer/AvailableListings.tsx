"use client";

import Link from "next/link";
import { ListFilter } from "lucide-react";
import ListingCard from "./ListingCard";
import { ALL_LISTINGS } from "@/lib/mockData";

export default function AvailableListings() {
    // Show only the first 4 listings on the dashboard
    const displayedListings = ALL_LISTINGS.slice(0, 4);

    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <ListFilter className="w-5 h-5 text-blue-600" /> Available For You
                </h2>
                <Link href="/dashboard/buyer/listings" className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline">
                    View All →
                </Link>
            </div>

            {/* Horizontal Scrollable List - Updated for 2 items per view on mobile */}
            <div className="p-4 flex overflow-x-auto pb-4 gap-3 md:gap-4 snap-x scrollbar-hide">
                {displayedListings.map((item) => (
                    <div key={item.id} className="min-w-[calc(50%_-_0.5rem)] max-w-[calc(50%_-_0.5rem)] md:min-w-[280px] md:max-w-[280px] flex-none snap-start">
                        <ListingCard listing={item} />
                    </div>
                ))}
            </div>
        </div>
    );
}
