"use client";

import TopBar from "@/components/dashboard/TopBar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <TopBar />
            <div className="flex-1 overflow-y-auto">
                {children}
            </div>
        </div>
    );
}
