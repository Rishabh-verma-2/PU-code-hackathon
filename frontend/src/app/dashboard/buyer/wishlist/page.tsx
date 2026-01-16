"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Heart, Bell, ShoppingBag, Store, MapPin, Star, TrendingDown, ArrowRight, Trash2 } from "lucide-react";

export default function WishlistPage() {
    const [activeTab, setActiveTab] = useState<'Crops' | 'Sellers' | 'Alerts'>('Crops');

    // Mock Data
    const savedCrops = [
        {
            id: 1,
            name: "Premium Basmati Rice",
            price: "₹ 4,500/quintal",
            image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=200",
            seller: "Punjab Agro",
            location: "Amritsar, PB"
        },
        {
            id: 2,
            name: "Organic Red Chilli",
            price: "₹ 12,000/quintal",
            image: "https://images.unsplash.com/photo-1563201515-ad24513bb937?auto=format&fit=crop&q=80&w=200",
            seller: "Spices of India",
            location: "Guntur, AP"
        }
    ];

    const savedSellers = [
        {
            id: 1,
            name: "Ramesh Kumar",
            role: "Verified Farmer",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
            rating: 4.8,
            reviews: 124,
            location: "Mandya, KA",
            crops: 12
        },
        {
            id: 2,
            name: "Green Valley Farms",
            role: "Organic Producer",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100",
            rating: 4.9,
            reviews: 89,
            location: "Nashik, MH",
            crops: 8
        }
    ];

    const priceAlerts = [
        {
            id: 1,
            crop: "Mustard Seeds",
            targetPrice: "₹ 5,200",
            currentPrice: "₹ 5,350",
            trend: "down", // Price is going down towards target
            image: "https://plus.unsplash.com/premium_photo-1675237625695-184e622b1093?auto=format&fit=crop&q=80&w=200"
        },
        {
            id: 2,
            crop: "Potato (Jyoti)",
            targetPrice: "₹ 1,800",
            currentPrice: "₹ 1,950",
            trend: "stable",
            image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=200"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-white p-4 sticky top-0 z-10 shadow-sm flex items-center gap-3">
                <Link href="/dashboard/buyer" className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors text-slate-500 hover:text-slate-700">
                    <ChevronLeft className="w-6 h-6" />
                </Link>
                <div>
                    <h1 className="text-xl font-black text-slate-800">Saved Items</h1>
                    <p className="text-xs text-slate-500">Manage your wishlist & alerts</p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto p-4 space-y-6">
                {/* Tabs */}
                <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
                    {(['Crops', 'Sellers', 'Alerts'] as const).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 min-w-[100px] py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === tab
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            {tab === 'Crops' && <ShoppingBag className="w-4 h-4" />}
                            {tab === 'Sellers' && <Store className="w-4 h-4" />}
                            {tab === 'Alerts' && <Bell className="w-4 h-4" />}
                            {tab === 'Crops' ? 'Saved Crops' : tab === 'Sellers' ? 'Saved Sellers' : 'Price Alerts'}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="space-y-4">
                    {/* SAVED CROPS TAB */}
                    {activeTab === 'Crops' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {savedCrops.map(crop => (
                                <div key={crop.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4">
                                    <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 relative">
                                        <Image src={crop.image} alt={crop.name} fill className="object-cover" unoptimized />
                                        <button className="absolute top-1 right-1 p-1.5 bg-white/80 rounded-full text-red-500 hover:bg-red-50 transition-colors">
                                            <Heart className="w-3.5 h-3.5 fill-current" />
                                        </button>
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="font-bold text-gray-900">{crop.name}</h3>
                                            <p className="text-sm text-gray-500">{crop.seller}</p>
                                        </div>
                                        <div className="flex items-end justify-between mt-2">
                                            <p className="font-black text-gray-900">{crop.price}</p>
                                            <button className="px-3 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition-colors">
                                                Buy Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* SAVED SELLERS TAB */}
                    {activeTab === 'Sellers' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {savedSellers.map(seller => (
                                <Link key={seller.id} href={`/dashboard/buyer/sellers/${encodeURIComponent(seller.name)}`}>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                        <div className="flex items-center gap-4">
                                            <div className="w-14 h-14 rounded-full overflow-hidden relative border border-gray-100">
                                                <Image src={seller.image} alt={seller.name} fill className="object-cover" unoptimized />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-bold text-gray-900 flex items-center gap-1">
                                                    {seller.name}
                                                    <span className="bg-green-100 text-green-700 text-[10px] px-1.5 py-0.5 rounded-full uppercase tracking-wider">Verified</span>
                                                </h3>
                                                <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                                                    <span className="flex items-center gap-1 text-yellow-600 font-bold">
                                                        <Star className="w-3 h-3 fill-current" /> {seller.rating}
                                                    </span>
                                                    <span>• {seller.reviews} Reviews</span>
                                                </div>
                                            </div>
                                            <button className="text-gray-400 hover:text-red-500 transition-colors">
                                                <Heart className="w-5 h-5 fill-current text-red-500" />
                                            </button>
                                        </div>
                                        <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between text-xs text-gray-500">
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-3.5 h-3.5" /> {seller.location}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Store className="w-3.5 h-3.5" /> {seller.crops} Listings
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {/* PRICE ALERTS TAB */}
                    {activeTab === 'Alerts' && (
                        <div className="space-y-4">
                            {priceAlerts.map(alert => (
                                <div key={alert.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4 items-center">
                                    <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 relative">
                                        <Image src={alert.image} alt={alert.crop} fill className="object-cover" unoptimized />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-bold text-gray-900">{alert.crop}</h3>
                                            <button className="text-gray-400 hover:text-red-500 transition-colors p-1">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-6 mt-2">
                                            <div>
                                                <p className="text-[10px] text-gray-400 uppercase font-bold">Target</p>
                                                <p className="font-bold text-gray-900">{alert.targetPrice}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-gray-400 uppercase font-bold">Current</p>
                                                <div className="flex items-center gap-1">
                                                    <p className="font-bold text-gray-500">{alert.currentPrice}</p>
                                                    {alert.trend === 'down' && (
                                                        <span className="text-green-600 bg-green-50 px-1 rounded text-[10px] font-bold flex items-center">
                                                            <TrendingDown className="w-3 h-3 mr-0.5" /> Dropping
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <button className="w-full py-3 rounded-xl border-2 border-dashed border-blue-200 text-blue-600 font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                                <Bell className="w-4 h-4" />
                                Create New Alert
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
