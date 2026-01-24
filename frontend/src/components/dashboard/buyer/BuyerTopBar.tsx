"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { User, X, Menu, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import NotificationBell from "@/components/common/NotificationBell";

interface BuyerTopBarProps {
    onMenuClick?: () => void;
}

export default function BuyerTopBar({ onMenuClick }: BuyerTopBarProps) {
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
                {/* Notifications */}
                <NotificationBell viewAllHref="/dashboard/buyer/notifications" />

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
