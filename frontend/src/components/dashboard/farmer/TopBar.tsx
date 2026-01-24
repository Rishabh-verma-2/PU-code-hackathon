"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sprout, Menu, User, X } from "lucide-react";
import Sidebar from "@/components/dashboard/farmer/Sidebar";
import { authService } from "@/services/authService";
import { useLanguage } from "@/context/LanguageContext";
import NotificationBell from "@/components/common/NotificationBell";

export default function TopBar() {
    const { language, setLanguage, t } = useLanguage();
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
                {/* Notifications */}
                <NotificationBell viewAllHref="/dashboard/notifications" />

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
