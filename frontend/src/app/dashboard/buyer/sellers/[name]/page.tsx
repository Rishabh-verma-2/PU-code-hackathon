"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, MapPin, Star, ShieldCheck, Mail, Phone, Calendar, Heart } from "lucide-react";
import { ALL_LISTINGS } from "@/lib/mockData";
import ListingCard from "@/components/dashboard/buyer/ListingCard";
import toast from "react-hot-toast";

export default function SellerProfilePage({ params }: { params: Promise<{ name: string }> }) {
    const { name } = use(params);
    const router = useRouter();
    const decodedName = decodeURIComponent(name);

    // Find all listings by this seller
    const sellerListings = ALL_LISTINGS.filter(l => l.seller === decodedName);

    // Get seller details from the first listing found (mock data limitation)
    const sellerInfo = sellerListings[0] || {
        seller: decodedName,
        location: "Unknown Location",
        rating: 4.5,
        joinedDate: "Jan 2024", // Mock date
        verified: false
    } as any; // Type assertion since verified is optional in listing type but we want to use it

    const [isSaved, setIsSaved] = useState(false);

    const toggleSave = () => {
        setIsSaved(!isSaved);
        if (!isSaved) {
            toast.success(`${decodedName} added to saved sellers`);
        } else {
            toast.success(`${decodedName} removed from saved sellers`);
        }
    };

    return (
        <div className="p-4 md:p-8 pb-24 max-w-7xl mx-auto space-y-8">
            {/* Back Button */}
            <button
                onClick={() => router.back()}
                className="inline-flex items-center text-gray-500 hover:text-blue-600 transition-colors font-medium"
            >
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </button>

            {/* Seller Header Profile */}
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-6 relative">
                <button
                    onClick={toggleSave}
                    className={`absolute top-4 right-4 p-2.5 rounded-full transition-all ${isSaved ? 'bg-red-50 text-red-500 shadow-sm' : 'bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-500'}`}
                >
                    <Heart className={`w-6 h-6 ${isSaved ? 'fill-current' : ''}`} />
                </button>
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-4xl shadow-inner border-4 border-white ring-1 ring-gray-100">
                    {decodedName.charAt(0)}
                </div>

                <div className="flex-1 text-center md:text-left space-y-4">
                    <div className="flex flex-col md:flex-row items-center gap-3 mb-2">
                        <div className="flex items-center gap-3">
                            <h1 className="text-3xl font-extrabold text-gray-900">{decodedName}</h1>
                        </div>
                        {sellerInfo.verified && (
                            <span className="flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                <ShieldCheck className="w-4 h-4" /> Verified Farmer
                            </span>
                        )}
                    </div>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            {sellerInfo.location}
                        </span>
                        <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            Joined Jan 2024
                        </span>
                        <span className="flex items-center gap-1 text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded-lg border border-yellow-100">
                            <Star className="w-4 h-4 fill-current" />
                            <span className="font-bold">{sellerInfo.rating} Rating</span>
                            <span className="text-gray-400 text-xs ml-1">(124 Reviews)</span>
                        </span>
                    </div>

                    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                        <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-sm text-sm">
                            <Mail className="w-4 h-4" />
                            Contact Seller
                        </button>
                        <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-5 py-2.5 rounded-xl font-bold hover:bg-gray-50 transition-colors text-sm">
                            <Phone className="w-4 h-4" />
                            Request Callback
                        </button>
                    </div>
                </div>

                <div className="hidden md:block bg-blue-50/50 p-4 rounded-xl border border-blue-100 text-center min-w-[200px]">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Total Sales</p>
                    <p className="text-3xl font-black text-blue-600">1.2k+</p>
                    <p className="text-xs text-green-600 font-bold mt-1 flex items-center justify-center gap-1">
                        <span className="bg-green-100 p-0.5 rounded">↑ 12%</span> this month
                    </p>
                </div>
            </div>

            {/* Seller's Listings */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900">Listings by {decodedName.split(' ')[0]}</h2>
                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-bold">
                        {sellerListings.length} Active Listings
                    </span>
                </div>

                {sellerListings.length > 0 ? (
                    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                        {sellerListings.map((listing) => (
                            <ListingCard key={listing.id} listing={listing} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                        <p className="text-gray-500 font-medium">No active listings found for this seller.</p>
                    </div>
                )}
            </div>
        </div >
    );
}
