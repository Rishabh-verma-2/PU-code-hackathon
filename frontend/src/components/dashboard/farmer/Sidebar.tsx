"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    TrendingUp,
    Sprout,
    Package,
    Truck,
    Wallet,
    Crown,
    Settings,
    User,
    HelpCircle,
    LogOut,
    X
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const { t } = useLanguage();
    const pathname = usePathname();
    const router = useRouter();

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    const menuItems = [
        { label: t("dash.nav.dashboard"), icon: LayoutDashboard, path: "/dashboard" },
        { label: t("dash.nav.marketPrices"), icon: TrendingUp, path: "/dashboard/prices" },
        { label: t("dash.nav.myListings"), icon: Sprout, path: "/dashboard/listings" },
        { label: t("dash.nav.orders"), icon: Package, path: "/dashboard/orders" },
        { label: t("dash.nav.transport"), icon: Truck, path: "/dashboard/transport" },
        { label: t("dash.nav.payments"), icon: Wallet, path: "/dashboard/payments" },
        { label: "Subscriptions", icon: Crown, path: "/dashboard/subscriptions" },
    ];

    const bottomItems = [
        { label: t("dash.nav.settings"), icon: Settings, path: "/dashboard/settings" },
        { label: t("dash.nav.profile"), icon: User, path: "/dashboard/profile" },
        { label: t("dash.nav.support"), icon: HelpCircle, path: "/dashboard/support" },
    ];

    const isActive = (path: string) => {
        if (path === '/dashboard' && pathname === '/dashboard') return true;
        if (path !== '/dashboard' && pathname.startsWith(path)) return true;
        return false;
    };

    if (!mounted) return null;

    return createPortal(
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/50 z-60 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                onClick={onClose}
            />

            {/* Sidebar Drawer */}
            <div
                className={`fixed inset-y-0 left-0 w-72 bg-white z-70 transform transition-transform duration-300 ease-in-out shadow-2xl flex flex-col ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {/* Header */}
                <div className="h-20 flex items-center justify-between px-6 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                            <Sprout className="w-5 h-5" />
                        </div>
                        <span className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-green-600 to-green-800">
                            SmartFasal
                        </span>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
                    {/* Main Menu */}
                    <div className="space-y-1">
                        <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{t("dash.nav.menu")}</p>
                        {menuItems.map((item) => {
                            const active = isActive(item.path);
                            const isSub = item.path === "/dashboard/subscriptions";
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    onClick={onClose}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative ${isSub
                                            ? "bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-900 font-bold border border-amber-200/50 shadow-sm hover:shadow-md"
                                            : active
                                                ? "bg-green-50 text-green-700 font-bold"
                                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium"
                                        }`}
                                >
                                    <Icon className={`w-5 h-5 ${isSub
                                            ? "text-amber-600 fill-amber-100"
                                            : active ? "text-green-600" : "text-gray-400 group-hover:text-gray-600"
                                        }`} strokeWidth={active || isSub ? 2.5 : 2} />
                                    <span>{item.label}</span>
                                    {isSub && (
                                        <span className="absolute right-3 w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Bottom Menu */}
                    <div className="space-y-1">
                        <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{t("dash.nav.general")}</p>
                        {bottomItems.map((item) => {
                            const active = isActive(item.path);
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    onClick={onClose}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${active
                                        ? "bg-green-50 text-green-700 font-bold"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium"
                                        }`}
                                >
                                    <Icon className={`w-5 h-5 ${active ? "text-green-600" : "text-gray-400 group-hover:text-gray-600"}`} strokeWidth={active ? 2.5 : 2} />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-gray-100 pb-safe">
                    <button
                        onClick={() => {
                            // Clear any stored auth data (mock)
                            if (typeof window !== 'undefined') {
                                localStorage.removeItem('token');
                                localStorage.removeItem('user');
                                sessionStorage.clear();
                            }
                            router.push('/login');
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 font-bold transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>{t("dash.nav.logout")}</span>
                    </button>
                </div>
            </div>
        </>,
        document.body
    );
}
