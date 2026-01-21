"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bell, User, X, Menu, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface BuyerTopBarProps {
    onMenuClick?: () => void;
}

export default function BuyerTopBar({ onMenuClick }: BuyerTopBarProps) {
    const [showNotifications, setShowNotifications] = useState(false);
    const [user, setUser] = useState<any>(null);
    const { cartCount } = useCart();
    const [animateCart, setAnimateCart] = useState(false);

    useEffect(() => {
        if (cartCount > 0) {
            setAnimateCart(true);
            const timer = setTimeout(() => setAnimateCart(false), 1000);
            return () => clearTimeout(timer);
        }
    }, [cartCount]);

    const notifications = [
        {
            id: 1,
            title: "Bid Accepted",
            message: "Farmer Ramesh Kumar accpeted your bid for 10 Tons of Wheat",
            time: "5 mins ago",
            unread: true
        },
        {
            id: 2,
            title: "New Matching Listing",
            message: "New Wheat listing in your preferred location (Kolar Mandi)",
            time: "2 hours ago",
            unread: false
        }
    ];

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        const handleUserUpdate = (event: CustomEvent) => {
            setUser(event.detail);
        };

        window.addEventListener("user-updated", handleUserUpdate as EventListener);
        return () => window.removeEventListener("user-updated", handleUserUpdate as EventListener);
    }, []);

    // Helper to get initials
    const getInitials = (name: string) => {
        return name ? name.charAt(0).toUpperCase() : "B";
    };

    return (
        <header className="bg-white border-b border-gray-100 h-16 px-4 flex items-center justify-between sticky top-0 z-40 shadow-sm relative">
            {/* Left: Hamburger & User Profile */}
            <div className="flex items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="p-2 -ml-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors md:hidden"
                >
                    <Menu className="w-6 h-6" />
                </button>

                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg border border-blue-200 overflow-hidden relative">
                        {user?.profilePicture ? (
                            <img
                                src={user.profilePicture}
                                alt={user.name}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            user ? getInitials(user.name) : "B"
                        )}
                    </div>
                    <div className="flex flex-col">
                        <h2 className="text-sm font-bold text-gray-900 leading-tight">
                            {user ? (user.name || "Buyer") : "Loading..."}
                        </h2>

                        <div className="flex items-center gap-1 text-xs text-gray-500">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            <span>
                                {user?.location ? `${user.location.district || ''}, ${user.location.state || ''}` : "Location"}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-1">
                {/* Notifications */}
                <div className="relative">
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className={`relative p-1 rounded-full transition-colors ${showNotifications ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50'}`}
                    >
                        <Bell className="w-6 h-6" />
                        <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
                    </button>

                    {/* Notification Dropdown */}
                    {showNotifications && (
                        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden animation-fade-in-up">
                            <div className="p-3 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                                <h3 className="font-bold text-gray-900 text-sm">Notifications</h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-blue-600 font-bold bg-blue-100 px-2 py-0.5 rounded-full">1 New</span>
                                    <button onClick={() => setShowNotifications(false)} className="p-1 hover:bg-gray-200 rounded-full text-gray-400 hover:text-gray-600">
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                            <div className="max-h-[300px] overflow-y-auto">
                                {notifications.map(notification => (
                                    <div key={notification.id} className={`p-3 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${notification.unread ? 'bg-blue-50/30' : ''}`}>
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="text-sm font-bold text-gray-800">{notification.title}</h4>
                                            <span className="text-[10px] text-gray-400 whitespace-nowrap ml-2">{notification.time}</span>
                                        </div>
                                        <p className="text-xs text-gray-500 leading-relaxed">{notification.message}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="p-2 border-t border-gray-50 text-center">
                                <Link
                                    href="/dashboard/buyer/notifications"
                                    onClick={() => setShowNotifications(false)}
                                    className="text-xs font-bold text-blue-600 hover:text-blue-700 block w-full py-1"
                                >
                                    View All Notifications
                                </Link>
                            </div>
                        </div>
                    )}
                </div>

                {/* Profile Button (Mobile/Desktop Backup) */}
                <Link
                    href="/dashboard/buyer/profile"
                    className="p-1 rounded-full text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                >
                    <User className="w-6 h-6" />
                </Link>

                <Link
                    href="/dashboard/buyer/cart"
                    className={`p-1 rounded-full text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors relative ${animateCart ? 'animate-bounce' : ''}`}
                >
                    <ShoppingCart className="w-6 h-6" />
                    {cartCount > 0 && (
                        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full px-1 ring-2 ring-white animate-in zoom-in duration-300">
                            {cartCount}
                        </span>
                    )}
                </Link>
            </div>
        </header>
    );
}
