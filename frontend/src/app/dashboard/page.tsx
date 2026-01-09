"use client";

import Link from "next/link";

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-gray-50 pt-36 md:pt-24 px-4 sm:px-6 lg:px-8 pb-12">
            <div className="max-w-7xl mx-auto">
                {/* Primary Action Section */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">What do you want to do today?</h1>

                    <div className="grid grid-cols-2 gap-3">
                        {/* Check Prices Button */}
                        <Link href="/dashboard/prices" className="block w-full">
                            <button className="w-full flex flex-col items-center justify-center p-3 bg-white border border-green-100 rounded-xl shadow-sm hover:shadow-md hover:border-green-500 hover:bg-green-50/50 transition-all group">
                                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-lg mb-2 group-hover:scale-110 transition-transform">
                                    📈
                                </div>
                                <span className="font-bold text-gray-800 text-xs group-hover:text-green-800">Check Prices</span>
                            </button>
                        </Link>

                        {/* Sell My Crop Button */}
                        <Link href="/dashboard/listings" className="block w-full">
                            <button className="w-full flex flex-col items-center justify-center p-3 bg-green-600 rounded-xl shadow-md shadow-green-200 hover:bg-green-700 hover:shadow-lg transition-all group">
                                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-lg mb-2 group-hover:scale-110 transition-transform">
                                    🚜
                                </div>
                                <span className="font-bold text-white text-xs">Sell My Crop</span>
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Today's Local Market Prices */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-gray-900">Today's Local Market Prices</h2>
                        <Link href="/dashboard/prices" className="text-green-700 font-bold text-sm hover:underline hover:text-green-800 transition-colors">
                            View All &rarr;
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        {[
                            { crop: "Wheat", price: "₹2,400 – ₹2,550", mandi: "Pune APMC", icon: "🌾", updated: "2 hours ago" },
                            { crop: "Onion", price: "₹1,800 – ₹2,200", mandi: "Lasalgaon", icon: "🧅", updated: "4 hours ago" },
                            { crop: "Soybean", price: "₹4,200 – ₹4,450", mandi: "Latur", icon: "🌱", updated: "1 day ago" }
                        ].map((item, index) => (
                            <div key={index} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xl">{item.icon}</span>
                                        <h3 className="font-bold text-gray-900">{item.crop}</h3>
                                    </div>
                                    <p className="text-green-700 font-bold text-lg mb-1">{item.price} <span className="text-xs text-gray-400 font-normal">/ quintal</span></p>

                                    <div className="flex flex-col gap-1">
                                        <div className="flex items-center gap-1 text-xs font-semibold text-gray-500">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                            {item.mandi}
                                        </div>
                                        <div className="flex items-center gap-1 text-[10px] font-medium text-gray-400">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                            Updated {item.updated}
                                        </div>
                                    </div>
                                </div>
                                <button className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                    <span className="font-bold text-sm">Contact</span>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* My Crop Listings */}
                <div className="mt-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-gray-900">My Crop Listings</h2>
                        <Link href="/dashboard/listings">
                            <button className="flex items-center gap-1 text-sm font-bold text-green-700 hover:text-green-800 hover:bg-green-50 px-3 py-1.5 rounded-lg transition-colors border border-green-100">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                                Add New Listing
                            </button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        {[
                            { crop: "Onion", quantity: "20 Quintals", status: "Waiting", color: "text-amber-700 bg-amber-50 border-amber-100", icon: "🧅" },
                            { crop: "Soybean", quantity: "50 Quintals", status: "Bid Received", color: "text-blue-700 bg-blue-50 border-blue-100", icon: "🌱" }
                        ].map((item, index) => (
                            <div key={index} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between group hover:border-green-200 transition-all">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-xl group-hover:bg-green-50 transition-colors">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">{item.crop} <span className="text-gray-400 font-normal ml-1">– {item.quantity}</span></h3>
                                        <div className={`mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${item.color}`}>
                                            <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-60"></span>
                                            Status: {item.status}
                                        </div>
                                    </div>
                                </div>
                                <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-full transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Buyer Requests (Matched) */}
                <div className="mt-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Buyer Requests (Matched)</h2>
                    <div className="grid grid-cols-1 gap-4">
                        {[
                            { crop: "Wheat (Lokwan)", price: "₹2,450", quantity: "10 Quintals", location: "Delhi", time: "Received 10 mins ago" },
                            { crop: "Soybean", price: "₹2,420", quantity: "5 Quintals", location: "Mumbai", time: "Received 1 hour ago" }
                        ].map((offer, index) => (
                            <div key={index} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-blue-500 relative overflow-hidden">
                                <div className="absolute top-0 right-0 bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-1 rounded-bl-lg">
                                    BUYER OFFERS
                                </div>
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-800 mb-1">{offer.crop}</h3>
                                        <div className="flex items-baseline gap-1 mb-1">
                                            <span className="text-2xl font-bold text-gray-900">{offer.price}</span>
                                            <span className="text-sm text-gray-500 font-medium">/ quintal</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                                            <span>{offer.quantity}</span>
                                            <span className="text-gray-300">•</span>
                                            <span className="flex items-center gap-0.5">
                                                <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                                {offer.location}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-bold text-sm shadow-md shadow-green-100 transition-colors">
                                        Accept
                                    </button>
                                    <button className="flex-1 bg-white border border-red-200 text-red-600 hover:bg-red-50 py-2 rounded-lg font-bold text-sm transition-colors">
                                        Reject
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
