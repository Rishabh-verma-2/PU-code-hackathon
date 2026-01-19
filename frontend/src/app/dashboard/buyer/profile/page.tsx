"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Edit2, Mail, Phone, MapPin, Calendar, Package, IndianRupee, Gavel, Globe, ShieldCheck } from "lucide-react";

export default function BuyerProfilePage() {
    const router = useRouter();

    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            // Enhance user object with safe defaults for profile display
            setUser({
                ...parsedUser,
                displayName: parsedUser.companyName || parsedUser.name,
                displayLocation: parsedUser.location ? `${parsedUser.location.district || ''}, ${parsedUser.location.state || ''}` : "Location not set",
                joinedDate: parsedUser.createdAt ? new Date(parsedUser.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : "Just Joined",
                language: "English (India)", // Default
                kycStatus: parsedUser.isVerified ? "Verified" : "Pending",
                avatar: parsedUser.profilePicture || "", // Will use fallback if empty
                stats: {
                    totalOrders: 0,
                    totalSpent: "₹ 0",
                    activeBids: 0
                }
            });
        }
    }, []);

    if (!user) return <div className="p-10 text-center">Loading Profile...</div>;

    return (
        <div className="p-4 md:p-8 pb-20 max-w-7xl mx-auto space-y-6">
            {/* Header / Back Button */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => router.back()}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors text-slate-500 hover:text-slate-700"
                >
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <h1 className="text-2xl font-black text-slate-800">My Profile</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Profile Card */}
                <div className="space-y-6">
                    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl shadow-blue-50/50 sticky top-24">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-br from-blue-500 to-indigo-600 mb-4 shadow-lg shadow-blue-200">
                                <div className="w-full h-full rounded-full bg-white p-1 overflow-hidden relative">
                                    <Image
                                        src={user.avatar}
                                        alt={user.name}
                                        fill
                                        className="object-cover rounded-full"
                                        unoptimized
                                    />
                                </div>
                            </div>
                            <h2 className="text-2xl font-black text-gray-900">{user.displayName}</h2>
                            <p className="text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-full text-sm mt-2">{user.role}</p>

                            <Link href="/dashboard/buyer/settings" className="mt-6 flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition-all shadow-lg shadow-gray-200 hover:-translate-y-0.5">
                                <Edit2 className="w-4 h-4" />
                                Edit Profile
                            </Link>
                        </div>

                        <div className="grid grid-cols-3 gap-2 mt-8 py-6 border-t border-gray-100">
                            <div className="text-center">
                                <p className="text-2xl font-black text-gray-900">{user.stats.totalOrders}</p>
                                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mt-1">Orders</p>
                            </div>
                            <div className="text-center border-l border-r border-gray-100">
                                <p className="text-2xl font-black text-gray-900">{user.stats.activeBids}</p>
                                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mt-1">Bids</p>
                            </div>
                            <div className="text-center">
                                <p className="text-xl font-black text-gray-900 truncate px-1">{user.stats.totalSpent}</p>
                                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mt-1">Spent</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Personal Details */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <span className="w-1 h-6 bg-blue-600 rounded-full"></span>
                            Personal Information
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                                    <UserIcon className="w-3.5 h-3.5" /> Full Name
                                </label>
                                <p className="text-base font-bold text-gray-900 border-b border-gray-100 pb-2">{user.name}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                                    <Mail className="w-3.5 h-3.5" /> Email Address
                                </label>
                                <p className="text-base font-bold text-gray-900 border-b border-gray-100 pb-2">{user.email}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                                    <Phone className="w-3.5 h-3.5" /> Phone Number
                                </label>
                                <p className="text-base font-bold text-gray-900 border-b border-gray-100 pb-2">{user.phone}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                                    <Calendar className="w-3.5 h-3.5" /> Joined Date
                                </label>
                                <p className="text-base font-bold text-gray-900 border-b border-gray-100 pb-2">{user.joinedDate}</p>
                            </div>

                            <div className="md:col-span-2 space-y-1">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                                    <MapPin className="w-3.5 h-3.5" /> primary Location
                                </label>
                                <p className="text-base font-bold text-gray-900 border-b border-gray-100 pb-2">{user.displayLocation}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                                    <Globe className="w-3.5 h-3.5" /> Language Preference
                                </label>
                                <p className="text-base font-bold text-gray-900 border-b border-gray-100 pb-2">{user.language}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                                    <ShieldCheck className="w-3.5 h-3.5" /> KYC Status
                                </label>
                                <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                                    <p className="text-base font-bold text-gray-900">{user.kycStatus}</p>
                                    {user.kycStatus === 'Verified' && (
                                        <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-extrabold flex items-center gap-1">
                                            <ShieldCheck className="w-3 h-3" /> Verified
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-blue-200">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div>
                                <h3 className="text-2xl font-black mb-2">Need Help?</h3>
                                <p className="text-blue-100 max-w-md">Our support team is available 24/7 to assist you with any issues related to your orders or account.</p>
                            </div>
                            <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg whitespace-nowrap">
                                Contact Support
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Helper component for icon
function UserIcon({ className }: { className?: string }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
    );
}
