"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LineChart, ShoppingCart, Package, Settings } from "lucide-react";

export default function BuyerBottomBar() {
    const pathname = usePathname();

    const links = [
        {
            name: "Home",
            href: "/dashboard/buyer",
            icon: Home,
            exact: true
        },
        {
            name: "Prices",
            href: "/dashboard/prices?source=buyer",
            icon: LineChart,
            exact: false
        },
        {
            name: "Marketplace",
            href: "/dashboard/buyer/listings",
            icon: ShoppingCart,
            exact: false
        },
        {
            name: "Orders",
            href: "/dashboard/buyer/orders",
            icon: Package,
            exact: false
        },
        {
            name: "Settings",
            href: "/dashboard/buyer/settings",
            icon: Settings,
            exact: false
        },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 pb-safe md:hidden">
            <div className="flex justify-around items-center px-2 py-3">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = link.exact
                        ? pathname === link.href.split('?')[0]
                        : pathname.startsWith(link.href.split('?')[0]);

                    return (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`flex flex-col items-center gap-1 min-w-[64px] transition-colors ${isActive
                                ? "text-blue-600 font-bold"
                                : "text-gray-500 hover:text-gray-900"
                                }`}
                        >
                            <div className={`p-1.5 rounded-xl transition-all ${isActive ? "bg-blue-50" : ""
                                }`}>
                                <Icon className={`w-5 h-5 ${isActive ? "fill-current" : ""}`} />
                            </div>
                            <span className="text-[10px] tracking-wide">{link.name}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
