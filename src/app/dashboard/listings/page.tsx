"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function MyListingsPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'active' | 'sold'>('active');

    // Mock Data
    const activeListings = [
        { id: 1, crop: "Onion (Red)", quantity: "20 Quintals", price: "₹2,200", status: "Live", views: 45, bids: 3, icon: "🧅", created: "2 days ago" },
        { id: 2, crop: "Soybean", quantity: "50 Quintals", price: "₹4,100", status: "Negotiation", views: 12, bids: 5, icon: "🌱", created: "5 days ago" },
        { id: 3, crop: "Wheat", quantity: "15 Quintals", price: "₹2,500", status: "Live", views: 8, bids: 0, icon: "🌾", created: "Just now" },
    ];

    const soldListings = [
        { id: 101, crop: "Tomato", quantity: "100 Crates", price: "Sold for ₹15,000", status: "Sold", date: "12 Oct 2024", icon: "🍅" },
        { id: 102, crop: "Potato", quantity: "30 Quintals", price: "Sold for ₹36,000", status: "Sold", date: "05 Sept 2024", icon: "🥔" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pt-24 px-4 sm:px-6 lg:px-8 pb-24 md:pb-12">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                        <button onClick={() => router.back()} className="p-2 bg-white rounded-full border border-gray-200 hover:bg-gray-50 text-gray-600 transition-all">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">My Listings 📋</h1>
                            <p className="text-gray-500 text-sm">Manage your crops for sale</p>
                        </div>
                    </div>
                    <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-bold transition-all shadow-md shadow-green-200">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                        <span className="hidden sm:inline">Add New</span>
                        <span className="sm:hidden">Add</span>
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex p-1 bg-white rounded-xl border border-gray-200 mb-6 w-full sm:w-auto sm:inline-flex">
                    <button
                        onClick={() => setActiveTab('active')}
                        className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'active' ? 'bg-green-50 text-green-700' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Active ({activeListings.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('sold')}
                        className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'sold' ? 'bg-green-50 text-green-700' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Sold History
                    </button>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeTab === 'active' ? (
                        activeListings.length > 0 ? (
                            activeListings.map((listing) => (
                                <div key={listing.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-green-200 transition-all group">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                                {listing.icon}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900">{listing.crop}</h3>
                                                <p className="text-sm text-gray-500">{listing.quantity} • {listing.price}</p>
                                            </div>
                                        </div>
                                        <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${listing.status === 'Live' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                            }`}>
                                            {listing.status}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mt-2">
                                        <div className="flex gap-4">
                                            <span className="flex items-center gap-1">
                                                <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                                {listing.views} Views
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"></path></svg>
                                                {listing.bids} Bids
                                            </span>
                                        </div>
                                        <span className="text-gray-400">{listing.created}</span>
                                    </div>

                                    <div className="mt-4 flex gap-2">
                                        <button className="flex-1 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">Edit</button>
                                        <button className="flex-1 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-bold hover:bg-green-100 transition-colors">Mark Sold</button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-2 text-center py-12 bg-white rounded-3xl border border-dashed border-gray-200">
                                <p className="text-gray-500 mb-2">No active listings.</p>
                                <button className="text-green-600 font-bold hover:underline">Create your first listing</button>
                            </div>
                        )
                    ) : (
                        soldListings.map((listing) => (
                            <div key={listing.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 opacity-75">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl grayscale">
                                            {listing.icon}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">{listing.crop}</h3>
                                            <p className="text-sm text-green-700 font-bold">{listing.price}</p>
                                        </div>
                                    </div>
                                    <div className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gray-100 text-gray-500">
                                        {listing.status}
                                    </div>
                                </div>
                                <div className="text-xs text-gray-400 mt-2 pl-15">
                                    Sold on {listing.date} • {listing.quantity}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
