"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import SharedMarketPrices from "@/components/dashboard/SharedMarketPrices";

function MarketPricesContent() {
    const searchParams = useSearchParams();
    const source = searchParams.get("source");
    // If source is buyer, back to buyer dashboard. Otherwise default to farmer dashboard.
    const backLink = source === "buyer" ? "/dashboard/buyer" : "/dashboard";

    return <SharedMarketPrices backLink={backLink} userType={source === "buyer" ? "buyer" : "farmer"} />;
}

export default function MarketPricesPage() {
    return (
        <Suspense fallback={<div className="p-6 flex justify-center text-gray-500">Loading market prices...</div>}>
            <MarketPricesContent />
        </Suspense>
    );
}
