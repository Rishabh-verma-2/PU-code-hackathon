"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    MapPin,
    Star,
    CheckCircle2,
    Building2,
    Calendar,
    Truck,
    Package,
    ShieldCheck,
    TrendingUp,
    Check,
    Wallet,
    ArrowLeft,
    ArrowRight,
    ShoppingBag,
    Heart,
    PenSquare,
    Phone,
    Mail
} from "lucide-react";

export default function BuyerProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    if (!user) return <div className="p-10 text-center">Loading Profile...</div>;

    // Derived Display Values
    const displayName = user.name || "Buyer";
    const displayCompany = user.companyName || "Independent Buyer";
    const displayLocation = user.location ? `${user.location.district || ''}, ${user.location.state || ''}` : "Location not set";
    const initials = displayName.charAt(0).toUpperCase();

    return (
        <div className="max-w-5xl mx-auto pt-2 px-4 pb-24">
            <button
                onClick={() => router.back()}
                className="fixed top-24 left-4 z-40 flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-gray-100 text-gray-600 hover:text-gray-900 font-bold transition-all hover:shadow-md"
            >
                <ArrowLeft className="w-5 h-5" />
            </button>

            {/* 1. Profile Header */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50 mb-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-50 to-indigo-50 z-0"></div>
                <div className="relative z-10 flex flex-col items-center gap-6 pt-12">
                    <div className="relative w-32 h-32 bg-white rounded-full p-2 shadow-xl shrink-0 mx-auto">
                        <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center text-blue-800 font-black text-4xl border-4 border-white overflow-hidden">
                            {user.profilePicture ? (
                                <img src={user.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                initials
                            )}
                        </div>
                        {user.isVerified && (
                            <div className="absolute -bottom-2 -right-2 bg-white p-1.5 rounded-full shadow-lg">
                                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-1.5 rounded-full">
                                    <Check className="w-4 h-4 stroke-[4]" />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 text-center space-y-2">
                        <div className="flex flex-col items-center gap-2 mb-1 justify-center">
                            <h1 className="text-3xl font-black text-gray-900">{displayName}</h1>
                            {user.companyName && (
                                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                    {user.companyName}
                                </span>
                            )}
                        </div>
                        <p className="flex items-center justify-center gap-2 text-gray-600 font-medium">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            {displayLocation}
                        </p>
                        <div className="flex items-center justify-center gap-4 text-sm text-gray-500 font-bold pt-2">
                            <span className="flex items-center gap-1 text-yellow-500">
                                <Star className="w-4 h-4 fill-current" /> 4.9 Rating
                            </span>
                            <span>•</span>
                            <span>Member since {new Date(user.createdAt || Date.now()).getFullYear()}</span>
                        </div>
                    </div>

                    <div className="mx-auto flex gap-3">
                        <Link href="/dashboard/buyer/settings" className="px-6 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-all shadow-lg shadow-gray-900/20 active:scale-95 flex items-center gap-2">
                            <PenSquare className="w-4 h-4" /> Edit
                        </Link>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">

                {/* Left Column: Details */}
                <div className="md:col-span-2 flex flex-col gap-6">

                    {/* 2. Business Overview */}
                    <section className="bg-white rounded-3xl p-6 border border-gray-100 shadow-lg shadow-gray-100/50">
                        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                            <span className="p-2 bg-blue-100 text-blue-600 rounded-lg"><Building2 className="w-5 h-5" /></span>
                            Business Details
                        </h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="p-4 bg-gray-50 rounded-2xl flex items-center gap-3">
                                <Phone className="w-5 h-5 text-gray-400" />
                                <div>
                                    <span className="text-xs font-bold text-gray-400 uppercase block">Mobile</span>
                                    <span className="font-bold text-gray-800">{user.mobileNumber}</span>
                                </div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-2xl flex items-center gap-3">
                                <Mail className="w-5 h-5 text-gray-400" />
                                <div>
                                    <span className="text-xs font-bold text-gray-400 uppercase block">Email</span>
                                    <span className="font-bold text-gray-800 truncate max-w-[150px]">{user.email || "Not Provided"}</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-4 grid sm:grid-cols-3 gap-4">
                            <div className="p-4 bg-gray-50 rounded-2xl border-l-4 border-blue-500">
                                <span className="text-xs font-bold text-gray-400 uppercase">Buyer Type</span>
                                <p className="font-bold text-gray-800 mt-1">{displayCompany}</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-2xl border-l-4 border-green-500">
                                <span className="text-xs font-bold text-gray-400 uppercase">KYC Status</span>
                                <p className="font-bold text-gray-800 mt-1">{user.isVerified ? "Verified" : "Pending"}</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-2xl border-l-4 border-purple-500">
                                <span className="text-xs font-bold text-gray-400 uppercase">Language</span>
                                <p className="font-bold text-gray-800 mt-1">English</p>
                            </div>
                        </div>
                    </section>

                    {/* 3. Recent Orders Banner */}
                    <Link href="/dashboard/buyer/orders" className="block transform transition-transform hover:-translate-y-1">
                        <div className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 text-white text-left shadow-lg hover:shadow-xl transition-all group relative overflow-hidden cursor-pointer">
                            <div className="relative z-10 flex items-center justify-between">
                                <div>
                                    <h3 className="text-2xl font-black mb-1">My Orders</h3>
                                    <p className="text-blue-100 font-medium">Track and manage your recent purchases</p>
                                </div>
                                <div className="p-4 bg-white/20 backdrop-blur-sm rounded-full group-hover:bg-white group-hover:text-blue-600 transition-colors">
                                    <ArrowRight className="w-6 h-6" />
                                </div>
                            </div>
                            <Package className="absolute -bottom-4 -right-4 w-32 h-32 text-white/10 rotate-12" />
                        </div>
                    </Link>

                    {/* 4. Wishlist Banner */}
                    <Link href="/dashboard/buyer/wishlist" className="block transform transition-transform hover:-translate-y-1">
                        <div className="w-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-3xl p-6 text-white text-left shadow-lg hover:shadow-xl transition-all group relative overflow-hidden cursor-pointer">
                            <div className="relative z-10 flex items-center justify-between">
                                <div>
                                    <h3 className="text-2xl font-black mb-1">Saved Items</h3>
                                    <p className="text-pink-100 font-medium">View your favorite crops and sellers</p>
                                </div>
                                <div className="p-4 bg-white/20 backdrop-blur-sm rounded-full group-hover:bg-white group-hover:text-rose-600 transition-colors">
                                    <Heart className="w-6 h-6" />
                                </div>
                            </div>
                            <ShoppingBag className="absolute -bottom-4 -right-4 w-32 h-32 text-white/10 rotate-12" />
                        </div>
                    </Link>

                </div>

                {/* Right Column: Stats & Trust */}
                <div className="space-y-8">

                    {/* 5. Performance Stats */}
                    <section className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl shadow-gray-200/50">
                        <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-blue-600" />
                            Buying Activity
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-500 font-bold">Orders Completed</span>
                                    <span className="text-gray-900 font-black">12</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2">
                                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-500 font-bold">Payment Reliability</span>
                                    <span className="text-gray-900 font-black">100%</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2">
                                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-500 font-bold">Total Spend</span>
                                    <span className="text-gray-900 font-black">₹ 8.5L</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2">
                                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 p-4 bg-blue-50 rounded-xl flex gap-3 items-start">
                            <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                            <p className="text-xs text-blue-800 font-medium leading-relaxed">
                                High trust score! You are eligible for exclusive deals and credit options.
                            </p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
