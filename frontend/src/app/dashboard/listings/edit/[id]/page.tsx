"use client";

import { useEffect, useState } from "react";
import ListingForm from "@/components/dashboard/farmer/ListingForm";
import { listingService } from "@/services/listingService";
import { useParams, useRouter } from "next/navigation";

export default function EditListingPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;
    const [listing, setListing] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchListing = async () => {
            try {
                // We need to find the listing. 
                // Since there isn't a "getListingById" in the frontend service exposed conveniently 
                // (it relies on getMyListings), we can fetch all and find, OR implement getListingById.
                // Fetching all is safer for now without changing service.
                const response = await listingService.getMyListings();
                if (response.success) {
                    const found = response.data.find((l: any) => l._id === id);
                    if (found) {
                        setListing(found);
                    } else {
                        // Redirect if not found
                        router.push('/dashboard/listings');
                    }
                }
            } catch (error) {
                console.error("Failed to load listing");
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchListing();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
            </div>
        );
    }

    if (!listing) return null;

    return (
        <div className="min-h-screen bg-gray-50 md:p-6 pb-24 md:pb-6">
            <div className="max-w-4xl mx-auto">
                <ListingForm listingToEdit={listing} />
            </div>
        </div>
    );
}
