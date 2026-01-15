"use client";

import Link from "next/link";
import { ListFilter } from "lucide-react";

/*
  Mock Listings for Buyer Dashboard
*/
const AVAILABLE_CROPS = [
    {
        id: 101,
        name: "Sharbati Wheat",
        variety: "Premium Grade A",
        price: "2,450",
        unit: "quintal",
        quantity: 50,
        seller: "Ramesh Kumar",
        location: "Sehore, MP",
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=400",
        postedAt: "12 Jan 2025",
        status: "Featured"
    },
    {
        id: 102,
        name: "Nashik Red Onion",
        variety: "N-53",
        price: "2,200",
        unit: "quintal",
        quantity: 100,
        seller: "Suresh Patil",
        location: "Nashik, MH",
        image: "https://images.unsplash.com/photo-1620574387735-3624d75b2dbc?auto=format&fit=crop&q=80&w=400",
        postedAt: "10 Jan 2025",
        status: "Low Stock"
    },
    {
        id: 103,
        name: "Organic Soybean",
        variety: "JS 335",
        price: "4,200",
        unit: "quintal",
        quantity: 25,
        seller: "Natural Farms",
        location: "Indore, MP",
        image: "https://plus.unsplash.com/premium_photo-1675237626068-78c4308ebf63?auto=format&fit=crop&q=80&w=400",
        postedAt: "08 Jan 2025",
        status: "Featured"
    },
    {
        id: 104,
        name: "Basmati Rice",
        variety: "1121 Extra Long",
        price: "3,800",
        unit: "quintal",
        quantity: 40,
        seller: "Punjab Agro",
        location: "Amritsar, PB",
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400",
        postedAt: "14 Jan 2025",
        status: "Active"
    }
];

export default function AvailableListings() {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <ListFilter className="w-5 h-5 text-blue-600" /> Available For You
                </h2>
                <Link href="/dashboard/listings" className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline">
                    View All →
                </Link>
            </div>

            {/* Horizontal Scrollable List - Updated for 2 items per view on mobile */}
            <div className="p-4 flex overflow-x-auto pb-4 gap-3 md:gap-4 snap-x scrollbar-hide">
                {AVAILABLE_CROPS.map((item) => (
                    <div key={item.id} className="min-w-[calc(50%_-_0.5rem)] max-w-[calc(50%_-_0.5rem)] md:min-w-[280px] md:max-w-[280px] flex-none snap-start bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
                        {/* Image Section */}
                        <div className="relative aspect-[4/3] w-full bg-gray-100">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />

                            {/* Status Badge (Bottom Left) */}
                            <div className={`absolute bottom-2 left-2 px-2 py-0.5 text-white text-[10px] font-bold rounded shadow-sm ${item.status === 'Featured' ? 'bg-[#00b207]' :
                                    item.status === 'Low Stock' ? 'bg-orange-500' : 'bg-blue-500'
                                }`}>
                                {item.status}
                            </div>

                            {/* Wishlist Heart Icon (Bottom Right) */}
                            <button className="absolute bottom-2 right-2 w-7 h-7 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors shadow-sm">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                            </button>
                        </div>

                        {/* Content Section */}
                        <div className="p-3">
                            {/* Date & Trusted Badge */}
                            <div className="flex items-start justify-between mb-2">
                                <div className="text-xs text-gray-500 font-medium">
                                    <p>{item.postedAt}</p>
                                </div>
                                <div className="flex items-center gap-1 bg-green-50 px-1.5 py-0.5 rounded border border-green-100">
                                    <div className="bg-green-500 rounded-full p-0.5">
                                        <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                    </div>
                                    <span className="text-[10px] font-bold text-green-700">Trusted</span>
                                </div>
                            </div>

                            <h3 className="text-sm font-bold text-gray-900 line-clamp-2 min-h-[40px] leading-tight mb-1">{item.variety} {item.name}</h3>

                            <div className="mt-2 mb-2">
                                <span className="text-base font-bold text-gray-900">₹ {item.price} <span className="text-xs font-normal text-gray-500">/{item.unit}</span></span>
                            </div>

                            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                <span className="line-clamp-1">{item.location}</span>
                            </div>

                            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 rounded-lg transition-colors">
                                View Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
