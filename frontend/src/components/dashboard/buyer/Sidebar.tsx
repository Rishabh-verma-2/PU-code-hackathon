"use client";

import { useEffect, useState } from "react";
// import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    TrendingUp,
    ShoppingBag,
    Users,
    Package,
    Heart,
    User,
    Settings,
    HelpCircle,
    LogOut,
    X,
    Sprout
} from "lucide-react";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function BuyerSidebar({ isOpen, onClose }: SidebarProps) {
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
        { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard/buyer" },
        { label: "Market Prices", icon: TrendingUp, path: "/dashboard/prices?source=buyer" },
        { label: "Buy Crops", icon: ShoppingBag, path: "/dashboard/buyer/listings" },
        { label: "Nearby Sellers", icon: Users, path: "/dashboard/buyer/sellers" },
        { label: "Saved Sellers", icon: Heart, path: "/dashboard/buyer/saved-sellers" }, // New Link
        { label: "Orders", icon: Package, path: "/dashboard/buyer/orders" },
        { label: "Wishlist", icon: Heart, path: "/dashboard/buyer/wishlist" },
    ];

    const bottomItems = [
        { label: "Profile", icon: User, path: "/dashboard/buyer/profile" },
        { label: "Settings", icon: Settings, path: "/dashboard/buyer/settings" },
        { label: "Help & Support", icon: HelpCircle, path: "/dashboard/buyer/support" },
    ];

    const isActive = (path: string) => {
        const cleanPath = path.split('?')[0];
        if (cleanPath === '/dashboard/buyer' && pathname === '/dashboard/buyer') return true;
        if (cleanPath !== '/dashboard/buyer' && pathname.startsWith(cleanPath)) return true;
        return false;
    };

    if (!mounted) return null;

    // For Desktop, render directly instead of portal if sidebar is static on desktop
    // But sticking to existing pattern where Sidebar seems to be a drawer on mobile 
    // AND likely static on desktop via layout configuration. 
    // The previous Sidebar used createPortal, implying it might be mobile-only or overlay.
    // However, the dashboard layout usually renders Sidebar statically on desktop.
    // Let's check layout usage. 
    // Layout does: <Sidebar /> (conditionally?) 

    // Actually, looking at layout.tsx (which I viewed earlier):
    // imports Sidebar from farmer/Sidebar
    // But layout.tsx doesn't seem to render <Sidebar /> for desktop directly in the JSX I saw?
    // Wait, I saw:
    // {isBuyerDashboard ? <BuyerTopBar /> : <TopBar />}
    // {children}
    // {isBuyerDashboard ? <BuyerBottomBar /> : <MobileBottomBar />}

    // I missed where the Desktop Sidebar is rendered! 
    // Let me check TopBar/BuyerTopBar, maybe it has the hamburger menu that opens Sidebar?
    // Or maybe Sidebar IS rendered in layout but I missed it in my view?
    // Re-reading layout.tsx content from previous turn...
    // It imports Sidebar but DOES NOT USE IT in the JSX I saw (lines 1-36).
    // line 3: import Sidebar from "@/components/dashboard/farmer/Sidebar";
    // But it's NOT in the returned JSX?
    // Ah, maybe the Sidebar is inside TopBar? Or imported but unused?
    // Wait, if I am to "create the sidebar and join the appropriate paths", I need to make sure it's actually rendered.

    // Let's assume for now I create the component, and then I'll fix Layout to render it.

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/50 z-60 transition-opacity duration-300 md:hidden ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                onClick={onClose}
            />

            {/* Sidebar Drawer Container - Fixed on Desktop, Slide-over on Mobile */}
            <div
                className={`fixed inset-y-0 left-0 w-72 bg-white z-70 transform transition-transform duration-300 ease-in-out shadow-2xl md:shadow-none md:translate-x-0 md:static md:z-0 flex flex-col border-r border-gray-100 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                {/* Header */}
                <div className="h-20 flex items-center justify-between px-6 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                            <Sprout className="w-5 h-5" />
                        </div>
                        <span className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-blue-800">
                            SmartFasal
                        </span>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors md:hidden"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
                    {/* Main Menu */}
                    <div className="space-y-1">
                        <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Menu</p>
                        {menuItems.map((item) => {
                            const active = isActive(item.path);
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    onClick={onClose}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${active
                                        ? "bg-blue-50 text-blue-700 font-bold"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium"
                                        }`}
                                >
                                    <Icon className={`w-5 h-5 ${active ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"}`} strokeWidth={active ? 2.5 : 2} />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </div>

                    {/* Bottom Menu */}
                    <div className="space-y-1">
                        <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">General</p>
                        {bottomItems.map((item) => {
                            const active = isActive(item.path);
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    onClick={onClose}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${active
                                        ? "bg-blue-50 text-blue-700 font-bold"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium"
                                        }`}
                                >
                                    <Icon className={`w-5 h-5 ${active ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"}`} strokeWidth={active ? 2.5 : 2} />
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
                        <span>Logout</span>
                    </button>
                </div>
            </div>
        </>
    );
}
