"use client";

import Sidebar from "@/components/dashboard/farmer/Sidebar";
import TopBar from "@/components/dashboard/farmer/TopBar";
import BuyerTopBar from "@/components/dashboard/buyer/BuyerTopBar";
import MobileBottomBar from "@/components/dashboard/farmer/MobileBottomBar";
import BuyerBottomBar from "@/components/dashboard/buyer/BuyerBottomBar";
import { usePathname } from "next/navigation";
import { Toaster } from "react-hot-toast";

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

            {isBuyerDashboard ? <BuyerBottomBar /> : <MobileBottomBar />}
            <Toaster
                position="top-center"
                containerStyle={{
                    top: 80
                }}
            />
        </div>
    );
}
