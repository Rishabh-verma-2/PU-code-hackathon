"use client";

import { useState } from "react";
import Sidebar from "@/components/dashboard/farmer/Sidebar";
import TopBar from "@/components/dashboard/farmer/TopBar";
import BuyerTopBar from "@/components/dashboard/buyer/BuyerTopBar";
import MobileBottomBar from "@/components/dashboard/farmer/MobileBottomBar";
import BuyerBottomBar from "@/components/dashboard/buyer/BuyerBottomBar";
import BuyerSidebar from "@/components/dashboard/buyer/Sidebar";
import { usePathname, useSearchParams } from "next/navigation";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/context/CartContext";
import { NotificationProvider } from "@/context/NotificationContext";
import { Suspense } from "react";

function DashboardContent({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const isBuyerDashboard = pathname.startsWith('/dashboard/buyer') || (pathname === '/dashboard/prices' && searchParams.get('source') === 'buyer');
    const isListingDetail = pathname.startsWith('/dashboard/buyer/listings/') && pathname.split('/').length > 4;
    const isAddOrEditListing = pathname === '/dashboard/listings/add' || pathname.startsWith('/dashboard/listings/edit/');

    const [isSidebarOpen, setSidebarOpen] = useState(false);

    return (
        <CartProvider>
            <NotificationProvider>
                <div className="min-h-screen bg-gray-50 flex flex-col">
                    {isBuyerDashboard ? <BuyerTopBar onMenuClick={() => setSidebarOpen(true)} /> : <TopBar />}

                    <div className="flex flex-1 overflow-hidden relative">
                        {isBuyerDashboard && (
                            <BuyerSidebar
                                isOpen={isSidebarOpen}
                                onClose={() => setSidebarOpen(false)}
                            />
                        )}

                        <div className="flex-1 overflow-y-auto pb-20 md:pb-0 h-[calc(100vh-64px)]">
                            {children}
                        </div>
                    </div>

                    {isBuyerDashboard ? (!isListingDetail && <BuyerBottomBar />) : (!isAddOrEditListing && <MobileBottomBar />)}
                    <Toaster
                        position="top-center"
                        containerStyle={{
                            top: 80
                        }}
                    />
                </div>
            </NotificationProvider>
        </CartProvider>
    );
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>}>
            <DashboardContent>{children}</DashboardContent>
        </Suspense>
    );
}
