"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Heart, Bell, ShoppingBag, Store, MapPin, Star, TrendingDown, ArrowRight, Trash2 } from "lucide-react";
import CreateAlertModal from "@/components/dashboard/buyer/CreateAlertModal";
import DeleteConfirmationModal from "@/components/dashboard/buyer/DeleteConfirmationModal";
import toast from "react-hot-toast";

export default function WishlistPage() {
    const [activeTab, setActiveTab] = useState<'Crops' | 'Sellers' | 'Alerts'>('Crops');
    const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
    const [alertToDelete, setAlertToDelete] = useState<number | null>(null);
    const [savedSellers, setSavedSellers] = useState([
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
    ]);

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

    const handleDeleteAlert = () => {
        if (!alertToDelete) return;

        // Simulate API deletion
        toast.success("Price alert deleted successfully");
        setAlertToDelete(null);
    };

    const handleUnsaveSeller = (e: React.MouseEvent, id: number, name: string) => {
        e.preventDefault(); // Prevent navigation to seller profile
        e.stopPropagation();

        setSavedSellers(prev => prev.filter(seller => seller.id !== id));
        toast.success(`${name} removed from saved sellers`);
    };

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

            <div className="max-w-5xl mx-auto p-6 space-y-8">
                {/* Tabs */}
                {/* Tabs */}
                <div className="flex justify-center w-full">
                    <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 flex w-full gap-2">
                        {(['Crops', 'Sellers', 'Alerts'] as const).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 py-3 rounded-xl text-sm sm:text-base font-bold transition-all duration-300 flex items-center justify-center gap-2 ${activeTab === tab
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-100'
                                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                                    }`}
                            >
                                <span className="hidden sm:inline">
                                    {tab === 'Crops' && <ShoppingBag className="w-4 h-4" />}
                                    {tab === 'Sellers' && <Store className="w-4 h-4" />}
                                    {tab === 'Alerts' && <Bell className="w-4 h-4" />}
                                </span>
                                {tab === 'Crops' ? 'Saved Crops' : tab === 'Sellers' ? 'Saved Sellers' : 'Price Alerts'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* SAVED CROPS TAB */}
                    {activeTab === 'Crops' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {savedCrops.map(crop => (
                                <div key={crop.id} className="group bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                    <div className="flex flex-col sm:flex-row gap-5">
                                        <div className="w-full sm:w-28 h-40 sm:h-28 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 relative shadow-inner">
                                            <Image src={crop.image} alt={crop.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" unoptimized />
                                            <button className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur rounded-full text-red-500 hover:bg-red-50 transition-colors shadow-sm">
                                                <Heart className="w-4 h-4 fill-current" />
                                            </button>
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between py-1">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <h3 className="font-bold text-gray-900 text-lg leading-tight">{crop.name}</h3>
                                                </div>
                                                <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                                                    <Store className="w-3 h-3" /> {crop.seller}
                                                </p>
                                                <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                                                    <MapPin className="w-3 h-3" /> {crop.location}
                                                </p>
                                            </div>
                                            <div className="flex items-end justify-between mt-3">
                                                <p className="font-black text-gray-900 text-xl">{crop.price}</p>
                                                <Link href={`/dashboard/buyer/listings/${crop.id}`} className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-all shadow-md shadow-blue-200 hover:shadow-lg active:scale-95">
                                                    Buy Now
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* SAVED SELLERS TAB */}
                    {activeTab === 'Sellers' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {savedSellers.map(seller => (
                                <Link key={seller.id} href={`/dashboard/buyer/sellers/${encodeURIComponent(seller.name)}`}>
                                    <div className="group bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                        <div className="flex flex-row items-center gap-4">
                                            <div className="w-14 h-14 rounded-full overflow-hidden relative border-2 border-white shadow-md ring-2 ring-gray-50 flex-shrink-0">
                                                <Image src={seller.image} alt={seller.name} fill className="object-cover" unoptimized />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start w-full">
                                                    <h3 className="font-bold text-gray-900 text-base sm:text-lg flex items-center gap-2 truncate pr-2">
                                                        {seller.name}
                                                        <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-extrabold flex-shrink-0">Verified</span>
                                                    </h3>
                                                    <button
                                                        onClick={(e) => handleUnsaveSeller(e, seller.id, seller.name)}
                                                        className="text-red-500 transition-colors p-1 hover:bg-red-50 rounded-full sm:hidden flex-shrink-0"
                                                    >
                                                        <Heart className="w-5 h-5 fill-current" />
                                                    </button>
                                                </div>
                                                <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                                                    <span className="flex items-center gap-1 text-yellow-600 font-bold bg-yellow-50 px-2 py-0.5 rounded-md">
                                                        <Star className="w-3 h-3 fill-current" /> {seller.rating}
                                                    </span>
                                                    <span className="truncate">• {seller.reviews} Reviews</span>
                                                </div>
                                            </div>
                                            <button
                                                onClick={(e) => handleUnsaveSeller(e, seller.id, seller.name)}
                                                className="text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full hidden sm:block flex-shrink-0"
                                            >
                                                <Heart className="w-6 h-6 fill-current" />
                                            </button>
                                        </div>
                                        <div className="mt-4 pt-3 border-t border-gray-50 flex flex-row items-center justify-between gap-3 text-xs sm:text-sm text-gray-500">
                                            <span className="flex items-center gap-1.5 truncate">
                                                <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" /> <span className="truncate">{seller.location}</span>
                                            </span>
                                            <span className="flex items-center gap-1.5 font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg w-fit flex-shrink-0 whitespace-nowrap">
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
                        <div className="space-y-4 max-w-3xl mx-auto">
                            {priceAlerts.map(alert => (
                                <div key={alert.id} className="group bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300">
                                    <div className="w-full">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-bold text-gray-900 text-lg">{alert.crop}</h3>
                                                <p className="text-xs text-gray-400 font-medium">Alert ID: #{alert.id}</p>
                                            </div>
                                            <button
                                                onClick={() => setAlertToDelete(alert.id)}
                                                className="text-gray-300 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-4 sm:gap-8 mt-3">
                                            <div>
                                                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-0.5">Target</p>
                                                <p className="font-black text-gray-900 text-xl">{alert.targetPrice}</p>
                                            </div>
                                            <div className="w-px h-8 bg-gray-100"></div>
                                            <div>
                                                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-0.5">Current</p>
                                                <div className="flex items-center gap-2">
                                                    <p className="font-bold text-gray-500 text-lg">{alert.currentPrice}</p>
                                                    {alert.trend === 'down' && (
                                                        <span className="text-green-600 bg-green-50 px-2 py-0.5 rounded-lg text-[10px] font-bold flex items-center shadow-sm">
                                                            <TrendingDown className="w-3 h-3 mr-1" /> Dropping
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <button
                                onClick={() => setIsAlertModalOpen(true)}
                                className="w-full py-4 rounded-2xl border-2 border-dashed border-blue-200 text-blue-600 font-bold hover:bg-blue-50 hover:border-blue-300 transition-all flex items-center justify-center gap-2 group"
                            >
                                <div className="p-2 bg-blue-100 rounded-full text-blue-600 group-hover:scale-110 transition-transform">
                                    <Bell className="w-5 h-5" />
                                </div>
                                <span className="text-lg">Create New Alert</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <CreateAlertModal
                isOpen={isAlertModalOpen}
                onClose={() => setIsAlertModalOpen(false)}
            />

            <DeleteConfirmationModal
                isOpen={!!alertToDelete}
                onClose={() => setAlertToDelete(null)}
                onConfirm={handleDeleteAlert}
                title="Delete Price Alert"
                message="Are you sure you want to remove this price alert? You will no longer receive notifications for this crop."
            />
        </div>
    );
}
