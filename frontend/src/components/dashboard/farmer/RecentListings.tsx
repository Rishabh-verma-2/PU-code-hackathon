"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Package, Loader2 } from "lucide-react";
import axios from "axios";

interface Listing {
    _id: string;
    commodity: string; // Changed to string
    variety: string;
    pricePerUnit: number;
    unit: string;
    quantity: number;
    status: string;
    location: string;
    createdAt: string;
    images: string[];
}

export default function RecentListings() {
    const [listings, setListings] = useState<Listing[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchListings = async () => {
            try {
                const token = localStorage.getItem("token");
                if (!token) return;

                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/listings/my-listings`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (response.data.success) {
                    setListings(response.data.data);
                }
            } catch (error) {
                console.error("Failed to fetch listings:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchListings();
    }, []);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-GB', {
            day: '2-digit', month: 'short', year: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="bg-white rounded-2xl border border-gray-100 p-8 flex justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-green-600" />
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <Package className="w-5 h-5 text-green-600" /> My Listings
                </h2>
                <Link href="/dashboard/listings" className="text-sm font-bold text-green-600 hover:text-green-700 hover:underline">
                    Manage Listings →
                </Link>
            </div>

            <div className="p-4 flex overflow-x-auto pb-4 gap-3 md:gap-4 snap-x scrollbar-hide">
                {listings.length === 0 ? (
                    <div className="w-full py-8 text-center text-gray-500">
                        <p className="mb-4">You haven't listed any crops yet.</p>
                        <Link href="/dashboard/listings" className="px-4 py-2 bg-green-600 text-white rounded-lg font-bold text-sm hover:bg-green-700">
                            Create First Listing
                        </Link>
                    </div>
                ) : (
                    listings.slice(0, 5).map((item) => (
                        <Link href={`/dashboard/listings/${item._id}`} key={item._id} className="min-w-[calc(50%_-_0.5rem)] max-w-[calc(50%_-_0.5rem)] md:min-w-[320px] md:max-w-none flex-none snap-start bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group block">
                            {/* Image Section */}
                            <div className="relative aspect-[4/3] w-full bg-gray-100">
                                {item.images && item.images.length > 0 ? (
                                    <img src={item.images[0]} alt={item.variety} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-green-50 flex items-center justify-center text-4xl">
                                        🌾
                                    </div>
                                )}

                                {/* Featured Badge */}
                                <div className={`absolute bottom-2 left-2 px-2 py-0.5 text-white text-[10px] font-bold rounded shadow-sm ${item.status === 'available' ? 'bg-[#00b207]' :
                                    item.status === 'sold' ? 'bg-red-500' : 'bg-orange-500'
                                    }`}>
                                    {item.status === 'available' ? 'Active' : item.status}
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="p-3">
                                {/* Date & Badge Row */}
                                <div className="flex items-start justify-between mb-2">
                                    <div className="text-xs text-gray-500 font-medium">
                                        {formatDate(item.createdAt)}
                                    </div>
                                    <div className="flex items-center gap-1 bg-green-50 px-1.5 py-0.5 rounded border border-green-100">
                                        <div className="bg-green-500 rounded-full p-0.5">
                                            <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                        </div>
                                        <span className="text-[10px] font-bold text-green-700">Verified</span>
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="text-sm font-bold text-gray-800 line-clamp-2 min-h-[40px] leading-tight">
                                    {item.variety} {item.commodity}
                                </h3>

                                {/* Price */}
                                <div className="mt-2 mb-1">
                                    <span className="text-base font-bold text-gray-900">₹ {item.pricePerUnit} /- <span className="text-xs font-normal text-gray-500">{item.unit === 'Quintal' ? 'Quintal' : 'Kg'}</span></span>
                                </div>

                                {/* Location */}
                                <div className="flex items-center gap-1 text-gray-400 mt-2">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                    <span className="text-[10px] line-clamp-1">{item.location}</span>
                                </div>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}
