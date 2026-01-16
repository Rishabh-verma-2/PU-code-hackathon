"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, Navigation, Star, Search, Filter } from "lucide-react";

export default function SellersPage() {
    const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

    const sellers = [
        {
            id: 1,
            name: "Ramesh Farms",
            location: "Kolar, Karnataka",
            rating: 4.8,
            distance: "2.5 km",
            image: "https://images.unsplash.com/photo-1595257841889-aaad4ef9f0ab?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
            topCrops: ["Tomato", "Potato"],
            coordinates: { top: "30%", left: "40%" }
        },
        {
            id: 2,
            name: "Green Valley Agro",
            location: "Hoskote, Karnataka",
            rating: 4.5,
            distance: "5.2 km",
            image: "https://images.unsplash.com/photo-1625246333195-098e98e5413f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
            topCrops: ["Onion", "Chilli"],
            coordinates: { top: "50%", left: "60%" }
        },
        {
            id: 3,
            name: "Organic Harvest",
            location: "Malur, Karnataka",
            rating: 4.9,
            distance: "8.0 km",
            image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
            topCrops: ["Carrot", "Beans"],
            coordinates: { top: "20%", left: "70%" }
        },
        {
            id: 4,
            name: "Suresh Patil",
            location: "Belgaum, Karnataka",
            rating: 4.6,
            distance: "12 km",
            image: "https://images.unsplash.com/photo-1594488517510-1c7c9439e605?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
            topCrops: ["Sugarcane", "Wheat"],
            coordinates: { top: "70%", left: "30%" }
        }
    ];

    const [activeSeller, setActiveSeller] = useState<number | null>(null);

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] md:h-screen bg-gray-50 overflow-hidden">
            {/* Header */}
            <div className="bg-white px-4 py-3 border-b border-gray-100 flex items-center gap-3 z-10 shadow-sm shrink-0">
                <Link href="/dashboard/buyer" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <div className="flex-1">
                    <h1 className="text-xl font-bold text-gray-900">Nearby Sellers</h1>
                    <p className="text-xs text-gray-500">Discover trusted farmers around you</p>
                </div>
                <div className="flex bg-gray-100 rounded-lg p-1">
                    <button
                        onClick={() => setViewMode('map')}
                        className={`px-3 py-1.5 rounded-md text-sm font-bold transition-all ${viewMode === 'map' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Map
                    </button>
                    <button
                        onClick={() => setViewMode('list')}
                        className={`px-3 py-1.5 rounded-md text-sm font-bold transition-all ${viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        List
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 relative overflow-hidden">
                {/* Search Overlay (Map Mode) */}
                {viewMode === 'map' && (
                    <div className="absolute top-4 left-4 right-4 md:left-8 md:right-auto md:w-96 z-20 space-y-3">
                        <div className="bg-white rounded-xl shadow-lg p-3 flex gap-2 items-center">
                            <Search className="w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search by crop or location..."
                                className="flex-1 outline-none text-sm text-gray-700"
                            />
                            <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">
                                <Filter className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                )}

                {/* Map View */}
                <div className={`absolute inset-0 transition-opacity duration-300 ${viewMode === 'map' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
                    {/* Mock Map Background - A simplified vector-like background */}
                    <div className="w-full h-full bg-[#e5e9ec] relative overflow-hidden cursor-move">
                        {/* Decorative Map Elements (Roads/Rivers) */}
                        <div className="absolute top-0 left-1/3 w-32 h-full bg-white/40 transform -skew-x-12 blur-sm pointer-events-none"></div>
                        <div className="absolute top-1/4 left-0 w-full h-24 bg-blue-100/30 transform rotate-3 blur-sm pointer-events-none"></div>
                        <div className="absolute bottom-1/3 right-0 w-2/3 h-16 bg-white/40 transform -rotate-6 blur-sm pointer-events-none"></div>

                        {/* Map Pins */}
                        {sellers.map((seller) => (
                            <div
                                key={seller.id}
                                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                                style={{ top: seller.coordinates.top, left: seller.coordinates.left }}
                                onClick={() => setActiveSeller(seller.id)}
                            >
                                {/* Pulse Effect */}
                                <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-20 group-hover:opacity-40 w-12 h-12 -ml-3 -mt-3"></div>

                                {/* Pin */}
                                <div className={`relative z-10 flex flex-col items-center transition-transform duration-200 ${activeSeller === seller.id ? 'scale-110' : 'hover:scale-110'}`}>
                                    <div className={`w-10 h-10 rounded-full border-4 border-white shadow-lg overflow-hidden ${activeSeller === seller.id ? 'ring-4 ring-blue-500/30' : ''}`}>
                                        <Image
                                            src={seller.image}
                                            alt={seller.name}
                                            width={40}
                                            height={40}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="w-2 h-2 bg-gray-800 rounded-full mt-1 opacity-20 blur-[1px]"></div>

                                    {/* Tooltip Label */}
                                    <div className="absolute top-full mt-2 bg-white px-3 py-1.5 rounded-lg shadow-xl border border-gray-100 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center z-20 pointer-events-none">
                                        <span className="font-bold text-xs text-gray-900">{seller.name}</span>
                                        <span className="text-[10px] text-gray-500">{seller.distance}</span>
                                        {/* Little triangle arrow */}
                                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white transform rotate-45 border-t border-l border-gray-100"></div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* User Location Pin */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                            <div className="w-4 h-4 bg-blue-600 rounded-full ring-4 ring-white shadow-xl relative z-10"></div>
                            <div className="absolute inset-0 bg-blue-600 rounded-full animate-ping opacity-50 w-full h-full"></div>
                        </div>
                    </div>

                    {/* Active Seller Card Popup */}
                    {activeSeller && (
                        <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-8 md:bottom-8 md:w-80 bg-white rounded-2xl shadow-2xl p-4 border border-gray-100 z-30 animate-in slide-in-from-bottom-5 fade-in duration-300">
                            <button
                                onClick={(e) => { e.stopPropagation(); setActiveSeller(null); }}
                                className="absolute top-2 right-2 p-1 bg-gray-100 rounded-full text-gray-400 hover:bg-gray-200"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>

                            {(() => {
                                const seller = sellers.find(s => s.id === activeSeller);
                                if (!seller) return null;
                                return (
                                    <div className="flex gap-4">
                                        <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                                            <Image
                                                src={seller.image}
                                                alt={seller.name}
                                                width={64}
                                                height={64}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold text-gray-900 truncate">{seller.name}</h3>
                                            <p className="text-xs text-gray-500 flex items-center gap-1 mb-1">
                                                <MapPin className="w-3 h-3" /> {seller.location}
                                            </p>
                                            <div className="flex items-center gap-2">
                                                <div className="flex items-center gap-1 bg-green-50 px-1.5 py-0.5 rounded text-green-700 text-xs font-bold">
                                                    <Star className="w-3 h-3 fill-current" />
                                                    {seller.rating}
                                                </div>
                                                <span className="text-xs text-gray-400">• {seller.distance}</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })()}

                            <div className="mt-4 grid grid-cols-2 gap-2">
                                <Link
                                    href={`/dashboard/buyer/sellers/${activeSeller}`}
                                    className="block w-full text-center py-2 bg-gray-50 hover:bg-gray-100 text-gray-900 text-sm font-bold rounded-xl transition-colors"
                                >
                                    View Profile
                                </Link>
                                <button className="block w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-colors">
                                    Contact
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* List View */}
                <div className={`absolute inset-0 bg-gray-50 overflow-y-auto p-4 md:p-6 transition-opacity duration-300 ${viewMode === 'list' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-20">
                        {sellers.map((seller) => (
                            <div key={seller.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex gap-3">
                                        <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-100">
                                            <Image
                                                src={seller.image}
                                                alt={seller.name}
                                                width={48}
                                                height={48}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">{seller.name}</h3>
                                            <p className="text-xs text-gray-500 flex items-center gap-1">
                                                <MapPin className="w-3 h-3" /> {seller.location}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-lg text-green-700 text-xs font-bold">
                                        <Star className="w-3 h-3 fill-current" />
                                        {seller.rating}
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {seller.topCrops.map((crop, idx) => (
                                        <span key={idx} className="text-xs font-medium bg-gray-50 text-gray-600 px-2.5 py-1 rounded-full border border-gray-100">
                                            {crop}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                    <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
                                        <Navigation className="w-3 h-3" />
                                        {seller.distance} away
                                    </span>
                                    <Link
                                        href={`/dashboard/buyer/sellers/${seller.id}`}
                                        className="text-sm font-bold text-blue-600 hover:text-blue-700"
                                    >
                                        View Profile
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
