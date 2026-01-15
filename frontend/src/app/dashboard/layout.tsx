"use client";

import Sidebar from "@/components/dashboard/farmer/Sidebar";
import TopBar from "@/components/dashboard/farmer/TopBar";
import BuyerTopBar from "@/components/dashboard/buyer/BuyerTopBar";
import MobileBottomBar from "@/components/dashboard/farmer/MobileBottomBar";
import { usePathname } from "next/navigation";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const isBuyerDashboard = pathname.startsWith('/dashboard/buyer');

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {isBuyerDashboard ? <BuyerTopBar /> : <TopBar />}

            <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
                {children}
            </div>

            {!isBuyerDashboard && <MobileBottomBar />}
        </div>
    );
}
