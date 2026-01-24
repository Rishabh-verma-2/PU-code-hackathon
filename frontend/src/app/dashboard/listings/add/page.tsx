"use client";

import ListingForm from "@/components/dashboard/farmer/ListingForm";
import { useRouter } from "next/navigation";

export default function AddListingPage() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-gray-50 md:p-6 pb-24 md:pb-6">
            <div className="max-w-4xl mx-auto">
                <ListingForm onCancel={() => router.back()} />
            </div>
        </div>
    );
}
