"use client";

import Link from "next/link";
import { Package } from "lucide-react";

const MOCK_LISTINGS = [
    {
        id: 1,
        name: "Sharbati Wheat",
        variety: "Premium Grade A",
        price: "2,450",
        unit: "quintal",
        quantity: 50,
        status: "Active",
        imageColor: "bg-amber-100 text-amber-700",
        icon: "🌾",
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=400",
        listedDate: "12 Jan 2025"
    },
    {
        id: 2,
        name: "Basmati Rice",
        variety: "1121 Steam",
        price: "3,800",
        unit: "quintal",
        quantity: 12,
        status: "Low Stock",
        imageColor: "bg-emerald-100 text-emerald-700",
        icon: "🍚",
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400",
        listedDate: "10 Jan 2025"
    },
    {
        id: 3,
        name: "Red Onion",
        variety: "Nashik Red",
        price: "2,200",
        unit: "quintal",
        quantity: 85,
        status: "Active",
        imageColor: "bg-purple-100 text-purple-700",
        icon: "🧅",
        image: "https://images.unsplash.com/photo-1620574387735-3624d75b2dbc?auto=format&fit=crop&q=80&w=400",
        listedDate: "08 Jan 2025"
    },
    {
        id: 4,
        name: "Fresh Potato",
        variety: "Indore 3797",
        price: "1,800",
        unit: "quintal",
        quantity: 120,
        status: "Active",
        imageColor: "bg-amber-100 text-amber-700",
        icon: "🥔",
        image: "https://images.unsplash.com/photo-1518977676651-71f646571813?auto=format&fit=crop&q=80&w=400",
        listedDate: "14 Jan 2025"
    }
];

export default function RecentListings() {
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
                {MOCK_LISTINGS.slice(0, 3).map((item) => (
                    <div key={item.id} className="min-w-[calc(50%_-_0.5rem)] max-w-[calc(50%_-_0.5rem)] md:min-w-[320px] md:max-w-none flex-none snap-start bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
                        {/* Image Section */}
                        <div className="relative aspect-[4/3] w-full bg-gray-100">
                            {item.image ? (
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className={`w-full h-full ${item.imageColor} flex items-center justify-center text-4xl`}>
                                    {item.icon}
                                </div>
                            )}

                            {/* Featured Badge */}
                            <div className={`absolute bottom-2 left-2 px-2 py-0.5 text-white text-[10px] font-bold rounded shadow-sm ${item.status === 'Active' ? 'bg-[#00b207]' :
                                item.status === 'Sold Out' ? 'bg-red-500' : 'bg-orange-500'
                                }`}>
                                {item.status === 'Active' ? 'Featured' : item.status}
                            </div>

                            {/* Heart Icon */}
                            <button className="absolute bottom-2 right-2 w-7 h-7 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors shadow-sm">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                            </button>
                        </div>

                        {/* Content Section */}
                        <div className="p-3">
                            {/* Date & Badge Row */}
                            <div className="flex items-start justify-between mb-2">
                                <div className="text-xs text-gray-500 font-medium">
                                    <p>{item.listedDate.split(' ')[0]} {item.listedDate.split(' ')[1]}</p>
                                    <p>{item.listedDate.split(' ')[2]}</p>
                                </div>
                                <div className="flex items-center gap-1 bg-green-50 px-1.5 py-0.5 rounded border border-green-100">
                                    <div className="bg-green-500 rounded-full p-0.5">
                                        <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                    </div>
                                    <span className="text-[10px] font-bold text-green-700">Trusted</span>
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="text-sm font-bold text-gray-800 line-clamp-2 min-h-[40px] leading-tight">
                                {item.variety} {item.name} for sale
                            </h3>

                            {/* Divider line implied by spacing, or we can add one if needed. The design is clean. */}

                            {/* Price */}
                            <div className="mt-2 mb-1">
                                <span className="text-base font-bold text-gray-900">₹ {item.price} /- <span className="text-xs font-normal text-gray-500">{item.unit === 'quintal' ? 'Quintal' : 'Kg'}</span></span>
                            </div>

                            {/* Seller Name (User) */}
                            <p className="text-xs font-bold text-gray-600 mb-2">You</p>

                            {/* Location */}
                            <div className="flex items-center gap-1 text-gray-400">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                <span className="text-[10px]">Nashik, Maharashtra</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
