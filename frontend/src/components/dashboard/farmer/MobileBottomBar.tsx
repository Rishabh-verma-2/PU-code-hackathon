"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Sprout, PlusCircle, Package, Wallet } from "lucide-react";
import AddListingModal from "@/components/dashboard/farmer/AddListingModal";

import { useLanguage } from "@/context/LanguageContext";

export default function MobileBottomBar() {
    const { t } = useLanguage();
    const pathname = usePathname();
    const [showAddModal, setShowAddModal] = useState(false);

    const isActive = (path: string) => {
        if (path === '/dashboard' && pathname === '/dashboard') return true;
        if (path !== '/dashboard' && pathname.startsWith(path)) return true;
        return false;
    };

    const navItems = [
        {
            label: t("dash.nav.home"),
            icon: House,
            path: "/dashboard"
        },
        {
            label: t("dash.nav.listings"),
            icon: Sprout,
            path: "/dashboard/listings"
        },
        {
            label: t("dash.nav.add"),
            icon: PlusCircle,
            path: null,
            isSpecial: true,
            action: () => setShowAddModal(true)
        },
        {
            label: t("dash.nav.orders"),
            icon: Package,
            path: "/dashboard/orders"
        },
        {
            label: t("dash.nav.earnings"),
            icon: Wallet,
            path: "/dashboard/payments"
        }
    ];

    return (
        <>
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:hidden pb-safe safe-area-bottom">
                <div className="flex justify-around items-center h-16">
                    {navItems.map((item) => {
                        const Icon = item.icon;

                        if (item.isSpecial) {
                            return (
                                <button
                                    key={item.label}
                                    onClick={item.action}
                                    className="flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors relative"
                                >
                                    <div className="bg-green-600 text-white p-3 rounded-full -mt-6 shadow-lg border-4 border-gray-50 active:scale-95 transition-transform">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <span className="text-[10px] font-medium text-gray-500">{item.label}</span>
                                </button>
                            );
                        }

                        const active = item.path ? isActive(item.path) : false;

                        return (
                            <Link
                                key={item.label}
                                href={item.path!}
                                className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${active ? 'text-green-600' : 'text-gray-500 hover:text-green-600'
                                    }`}
                            >
                                <Icon className={`w-6 h-6 ${active ? 'fill-current' : ''}`} strokeWidth={active ? 2.5 : 2} />
                                <span className="text-[10px] font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>

            {showAddModal && (
                <AddListingModal onClose={() => setShowAddModal(false)} />
            )}
        </>
    );
}
