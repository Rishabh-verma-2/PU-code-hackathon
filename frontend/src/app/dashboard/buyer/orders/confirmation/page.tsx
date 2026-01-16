"use client";

import { Suspense } from "react";
import OrderConfirmationContent from "./OrderConfirmationContent";

export default function OrderConfirmationPage() {
    return (
        <Suspense fallback={
            <div className="p-4 md:p-8 max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center">
                <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-500 mt-4">Loading order details...</p>
            </div>
        }>
            <OrderConfirmationContent />
        </Suspense>
    );
}
