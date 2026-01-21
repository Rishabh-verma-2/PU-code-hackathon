"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ListFilter } from "lucide-react";
import ListingCard from "./ListingCard";
import { listingService } from "@/services/listingService";
import { formatDistanceToNow } from "date-fns";


export default function AvailableListings() {
    const [listings, setListings] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchListings = async () => {
            try {
                const response = await listingService.getAllListings();
                if (response.success && Array.isArray(response.data)) {
                    // Map API data to ListingCard format
                    const mappedListings = response.data.map((item: any) => ({
                        id: item._id,
                        name: (item.commodity && item.commodity !== 'undefined') ? item.commodity : 'Crop',
                        variety: (item.variety && item.variety !== 'undefined') ? item.variety : '',
                        price: item.pricePerUnit,
                        unit: item.unit,
                        quantity: item.quantity,
                        seller: item.farmer?.name || "Verified Farmer",
                        location: item.location || "Location not specified",
                        image: item.images?.[0] || "/placeholder-crop.jpg", // Fallback image
                        postedAt: item.createdAt ? formatDistanceToNow(new Date(item.createdAt), { addSuffix: true }) : "Recently",
                        status: "Active", // Default status
                        verified: item.farmer?.isVerified || false
                    }));
                    setListings(mappedListings.slice(0, 4)); // Show top 4
                }
            } catch (error) {
                console.error("Failed to load listings", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchListings();
    }, []);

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

            {/* Horizontal Scrollable List */}
            {isLoading ? (
                <div className="p-8 flex justify-center">
                    <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
            ) : listings.length > 0 ? (
                <div className="p-4 flex overflow-x-auto pb-4 gap-3 md:gap-4 snap-x scrollbar-hide">
                    {listings.map((item) => (
                        <div key={item.id} className="min-w-[calc(50%_-_0.5rem)] max-w-[calc(50%_-_0.5rem)] md:min-w-[280px] md:max-w-[280px] flex-none snap-start">
                            <ListingCard listing={item} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="p-8 text-center text-gray-400 text-sm">
                    No active listings available right now.
                </div>
            )}
        </div>
    );
}
