"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const router = useRouter();

    // Mock User Data
    const user = {
        name: "Kisan Bhai",
        mobile: "+91 98765 43210",
        location: "Pune, Maharashtra",
        stats: {
            listings: 12,
            sold: "₹4.5L",
            rating: "4.8"
        }
    };

    const handleLogout = () => {
        console.log("Logging out...");
        router.push("/login");
    };

    const menuItems = [
        { icon: "🌾", label: "My Crops", sub: "Manage your listings", href: "/dashboard/listings" },
        { icon: "📜", label: "Order History", sub: "Past transactions", href: "#" },
        { icon: "🏦", label: "Bank Details", sub: "For payments", href: "#" },
        { icon: "🌍", label: "App Language", sub: "English / Hindi", href: "#" },
        { icon: "📞", label: "Help & Support", sub: "Contact us", href: "#" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pb-24 md:pb-12">
            {/* Header / Cover */}
            <div className="relative h-48 bg-gradient-to-r from-green-600 to-emerald-800">
                <div className="absolute top-0 left-0 right-0 p-4 pt-20 md:pt-4 flex justify-between items-center text-white/90">
                    <button onClick={() => router.back()} className="p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all flex items-center gap-2 pr-4">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                        <span className="text-sm font-bold">Back</span>
                    </button>
                    <span className="font-bold tracking-wide">Profile</span>
                    <button className="p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    </button>
                </div>
            </div>

            {/* Profile Content */}
            <div className="px-4 -mt-20 relative z-10">
                {/* Profile Card */}
                <div className="bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center text-center">
                    <div className="relative mb-3">
                        <div className="w-24 h-24 rounded-full border-4 border-white bg-green-100 flex items-center justify-center text-green-700 text-3xl font-bold shadow-md">
                            {user.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="absolute bottom-0 right-0 bg-blue-500 text-white p-1 rounded-full border-2 border-white" title="Verified Farmer">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-1">
                        {user.name}
                        <span className="text-blue-500 text-xs bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">Verified</span>
                    </h2>
                    <p className="text-gray-500 text-sm mt-1 mb-4 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        {user.location}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 w-full pt-4 border-t border-gray-100">
                        <div className="text-center p-2 rounded-xl bg-gray-50">
                            <p className="text-lg font-bold text-gray-900">{user.stats.listings}</p>
                            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wide">Listings</p>
                        </div>
                        <div className="text-center p-2 rounded-xl bg-gray-50">
                            <p className="text-lg font-bold text-gray-900">{user.stats.sold}</p>
                            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wide">Sold</p>
                        </div>
                        <div className="text-center p-2 rounded-xl bg-gray-50">
                            <p className="text-lg font-bold text-gray-900 flex items-center justify-center gap-0.5">
                                {user.stats.rating} <span className="text-amber-400 text-xs">★</span>
                            </p>
                            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wide">Rating</p>
                        </div>
                    </div>
                </div>

                {/* Menu */}
                <div className="mt-6 space-y-3">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2">Account</p>
                    {menuItems.map((item, index) => (
                        <Link href={item.href} key={index} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100/50 hover:bg-gray-50 transition-colors group">
                            <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-gray-900 text-sm">{item.label}</h3>
                                <p className="text-xs text-gray-400">{item.sub}</p>
                            </div>
                            <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                        </Link>
                    ))}

                    <button
                        onClick={handleLogout}
                        className="w-full mt-6 py-3 text-red-500 font-bold text-sm bg-red-50 rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                        Log Out
                    </button>

                    <p className="text-center text-xs text-gray-400 py-4">
                        Version 1.0.0
                    </p>
                </div>
            </div>
        </div>
    );
}
