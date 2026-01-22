"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShieldCheck, MapPin, Trash2, Heart } from "lucide-react";
import { sellerService } from "@/services/sellerService";
import toast from "react-hot-toast";

export default function SavedSellersPage() {
    const [sellers, setSellers] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchSavedSellers();
    }, []);

    const fetchSavedSellers = async () => {
        try {
            const response = await sellerService.getSavedSellers();
            if (response.success) {
                setSellers(response.sellers);
            }
        } catch (error) {
            console.error("Failed to load saved sellers", error);
            toast.error("Failed to load saved sellers");
        } finally {
            setIsLoading(false);
        }
    };

    const handleUnsave = async (e: React.MouseEvent, sellerId: string) => {
        e.preventDefault();
        e.stopPropagation(); // Stop event bubbling
        try {
            const response = await sellerService.toggleSaveSeller(sellerId);
            if (response.success) {
                toast.success("Seller removed from saved");
                setSellers(sellers.filter(s => s._id !== sellerId));
            }
        } catch (error) {
            toast.error("Failed to remove seller");
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen pb-20">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-8 pb-20 max-w-7xl mx-auto space-y-6">
            <div className="flex items-center gap-4 mb-6">
                <Link href="/dashboard/buyer" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Saved Farmers</h1>
                    <p className="text-sm text-gray-500">{sellers.length} {sellers.length === 1 ? 'farmer' : 'farmers'} saved</p>
                </div>
            </div>

            {sellers.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
                    <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Heart className="w-10 h-10 text-red-500" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">No Saved Farmers Yet</h2>
                    <p className="text-gray-500 mt-2 max-w-sm mx-auto">
                        Save verified farmers to quickly access their profiles and latest crop listings.
                    </p>
                    <Link
                        href="/dashboard/buyer/listings"
                        className="inline-block mt-8 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-blue-200"
                    >
                        Browse Farmers
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {sellers.map((seller) => (
                        <Link
                            href={`/dashboard/buyer/sellers/${seller._id}`}
                            key={seller._id}
                            className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all p-5 flex flex-col items-center text-center group relative overflow-hidden"
                            style={{ position: 'relative' }} // Ensure positioning context
                        >
                            <div className="w-24 h-24 rounded-full bg-gray-100 mb-4 overflow-hidden relative border-4 border-white shadow-md">
                                {seller.profilePicture ? (
                                    <Image
                                        src={seller.profilePicture}
                                        alt={seller.name}
                                        fill
                                        className="object-cover"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-gray-400">
                                        {seller.name.charAt(0)}
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={(e) => handleUnsave(e, seller._id)}
                                className="absolute top-3 right-3 p-2 bg-red-50 hover:bg-red-100 text-red-500 rounded-full transition-colors z-10"
                                title="Remove from saved"
                            >
                                <Heart className="w-5 h-5 fill-current" />
                            </button>

                            <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors flex items-center gap-1.5">
                                {seller.name}
                                {seller.isVerified && <ShieldCheck className="w-4 h-4 text-green-500" />}
                            </h3>

                            <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                                <MapPin className="w-3.5 h-3.5" />
                                {seller.farmLocation ? (() => {
                                    const parts = seller.farmLocation.split(',');
                                    return parts.length > 1
                                        ? parts.slice(-2).join(', ').trim()
                                        : seller.farmLocation;
                                })() : (seller.location?.district ? `${seller.location.district}, ${seller.location.state}` : "Location N/A")}
                            </p>

                            {(seller.farmSize || seller.farmType) && (
                                <div className="mt-4 pt-4 border-t border-gray-50 w-full flex justify-between text-xs font-medium text-gray-500">
                                    <span>{seller.farmSize || "N/A"}</span>
                                    <span>{seller.farmType || "Farm"}</span>
                                </div>
                            )}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
