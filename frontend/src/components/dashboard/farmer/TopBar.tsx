"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sprout, Menu, User, X } from "lucide-react";
import Sidebar from "@/components/dashboard/farmer/Sidebar";
import { authService } from "@/services/authService";
import { useLanguage } from "@/context/LanguageContext";

export default function TopBar() {
    const { language, setLanguage, t } = useLanguage();
    const [showNotifications, setShowNotifications] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const fetchUser = async () => {
            const userData = await authService.getCurrentUser();
            if (userData) {
                setUser(userData);
            } else {
                // Fallback to local storage if API fails or for immediate display
                const stored = localStorage.getItem('user');
                if (stored) {
                    const parsed = JSON.parse(stored);
                    setUser(parsed);
                }
            }
        };
        fetchUser();

        // Listen for profile updates
        // Listen for profile updates
        const handleUserUpdate = (event: Event) => {
            const customEvent = event as CustomEvent;
            console.log("TopBar: Received user-updated event", customEvent.detail);
            if (customEvent.detail) {
                setUser(customEvent.detail);
            } else {
                fetchUser();
            }
        };

        window.addEventListener("user-updated", handleUserUpdate);
        return () => window.removeEventListener("user-updated", handleUserUpdate);
    }, []);

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'hi' : 'en');
    };

    const notifications = [
        {
            id: 1,
            title: "Order #1234 Accepted",
            message: "Buyer Ramesh Gupta accepted your order",
            time: "2 mins ago",
            unread: true
        },
        {
            id: 2,
            title: "Price Alert: Tomato",
            message: "Tomato prices are up by 15% in Pune Mandi",
            time: "1 hour ago",
            unread: true
        },
        {
            id: 3,
            title: "New Message",
            message: "You have a new message from buyer Fresh Mart",
            time: "3 hours ago",
            unread: false
        }
    ];

    return (
        <header className="bg-white border-b border-gray-100 h-16 px-4 flex items-center justify-between sticky top-0 z-40 shadow-sm">
            {/* Left: Hamburger & User Profile */}
            <div className="flex items-center gap-3">
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="p-2 -ml-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors"
                >
                    <Menu className="w-6 h-6" />
                </button>

                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-lg border border-green-200 overflow-hidden">
                        {user?.profilePicture ? (
                            <img src={user.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            user?.name ? user.name.charAt(0).toUpperCase() : 'F'
                        )}
                    </div>
                    <div className="flex flex-col">
                        <h2 className="text-sm font-bold text-gray-900 leading-tight">{user?.name || "Farmer"}</h2>

                        <div className="flex items-center gap-1 text-xs text-gray-500">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            <span>
                                {user?.farmLocation
                                    ? user.farmLocation.split(',').slice(-2).map((s: string) => s.trim()).join(', ')
                                    : t("dash.nav.selectLocation")}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
                {/* Language Switch */}
                <button
                    onClick={toggleLanguage}
                    className="flex items-center gap-1 px-2 py-1.5 rounded-lg border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-colors"
                >
                    <span>{language === 'en' ? '🇺🇸 EN' : '🇮🇳 HI'}</span>
                </button>

                {/* Notifications */}
                <div className="relative">
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className={`relative p-2 rounded-full transition-colors ${showNotifications ? 'bg-green-50 text-green-600' : 'text-gray-500 hover:text-green-600 hover:bg-green-50'}`}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                        <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
                    </button>

                    {/* Notification Dropdown */}
                    {showNotifications && (
                        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden animation-fade-in-up">
                            <div className="p-3 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                                <h3 className="font-bold text-gray-900 text-sm">{t("dash.nav.notifications")}</h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-green-600 font-bold bg-green-100 px-2 py-0.5 rounded-full">3 {t("dash.nav.new")}</span>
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
                                    href="/dashboard/notifications"
                                    onClick={() => setShowNotifications(false)}
                                    className="text-xs font-bold text-green-600 hover:text-green-700 block w-full py-1"
                                >
                                    {t("dash.nav.viewAllNotifications")}
                                </Link>
                            </div>
                        </div>
                    )}
                </div>

                {/* Profile Button */}
                <Link
                    href="/dashboard/profile"
                    className="p-2 rounded-full text-gray-500 hover:text-green-600 hover:bg-green-50 transition-colors"
                >
                    <User className="w-6 h-6" />
                </Link>
            </div>

            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        </header>
    );
}
