"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, MapPin, Star, ShieldCheck, Heart, Grid, List as ListIcon } from "lucide-react";
import { sellerService } from "@/services/sellerService";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

export default function SellerProfilePage() {
    const params = useParams();
    const id = params?.id as string;
    const router = useRouter();
    const { addToCart } = useCart();

    const [seller, setSeller] = useState<any>(null);
    const [listings, setListings] = useState<any[]>([]);
    const [isSaved, setIsSaved] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [analyzing, setAnalyzing] = useState(false);

    useEffect(() => {
        if (id) {
            fetchSellerProfile();
        }
    }, [id]);

    const fetchSellerProfile = async () => {
        setIsLoading(true);
        try {
            const response = await sellerService.getSellerProfile(id);
            if (response.success) {
                setSeller(response.seller);
                setListings(response.listings);
                setIsSaved(response.isSaved);
            }
        } catch (error) {
            console.error("Failed to load seller profile", error);
            toast.error("Failed to load seller profile");
        } finally {
            setIsLoading(false);
        }
    };

    const handleToggleSave = async () => {
        if (!seller) return;

        // Optimistic UI Update
        const previousState = isSaved;
        setIsSaved(!isSaved);

        try {
            const response = await sellerService.toggleSaveSeller(seller._id);
            if (response.success) {
                toast.success(response.message);
                // Sync with server response if needed (usually matches optimistic update)
                setIsSaved(response.isSaved);
            } else {
                // Revert on failure
                setIsSaved(previousState);
            }
        } catch (error: any) {
            setIsSaved(previousState);
            if (error.status === 401) {
                toast.error("Please login to save sellers");
                router.push("/login?role=buyer");
            } else {
                toast.error(error.message || "Failed to save seller");
            }
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!seller) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
                <h1 className="text-2xl font-bold text-gray-800">Seller Not Found</h1>
                <Link href="/dashboard/buyer/listings" className="text-blue-600 hover:underline mt-4">
                    Back to Listings
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header / Cover */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
                    <button onClick={() => router.back()} className="inline-flex items-center text-gray-500 hover:text-blue-600 transition-colors mb-6">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back
                    </button>

                    <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
                        {/* Profile Image */}
                        <div className="relative w-32 h-32 md:w-40 md:h-40 shrink-0">
                            <div className="w-full h-full rounded-full border-4 border-white shadow-lg overflow-hidden relative bg-blue-100 flex items-center justify-center text-4xl font-bold text-blue-600">
                                {seller.profilePicture ? (
                                    <Image
                                        src={seller.profilePicture}
                                        alt={seller.name}
                                        fill
                                        className="object-cover"
                                        unoptimized
                                    />
                                ) : (
                                    seller.name.charAt(0)
                                )}
                            </div>
                            {seller.isVerified && (
                                <div className="absolute bottom-1 right-2 bg-green-500 text-white p-1.5 rounded-full shadow-md border-2 border-white" title="Verified Seller">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                            )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 text-center md:text-left">
                            <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                                <h1 className="text-3xl font-bold text-gray-900">{seller.name}</h1>
                                {seller.isVerified && (
                                    <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-bold border border-green-200 mx-auto md:mx-0 w-fit">
                                        <ShieldCheck className="w-3 h-3" /> Verified Farmer
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center justify-center md:justify-start gap-4 text-gray-600 text-sm mb-4">
                                <span className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4" />
                                    {seller.farmLocation ? (() => {
                                        const parts = seller.farmLocation.split(',');
                                        return parts.length > 1
                                            ? parts.slice(-2).join(', ').trim()
                                            : seller.farmLocation;
                                    })() : (seller.location?.district ? `${seller.location.district}, ${seller.location.state}` : "Location N/A")}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                    4.8 (120 Reviews)
                                </span>
                            </div>

                            <div className="flex flex-wrap justify-center md:justify-start gap-3">
                                <div className="px-4 py-2 bg-gray-100 rounded-lg text-sm text-gray-700">
                                    <span className="font-bold block text-lg text-gray-900">{listings.length}</span>
                                    Active Listings
                                </div>
                                <div className="px-4 py-2 bg-gray-100 rounded-lg text-sm text-gray-700">
                                    <span className="font-bold block text-lg text-gray-900">{seller.farmSize || "N/A"}</span>
                                    Farm Size
                                </div>
                                <div className="px-4 py-2 bg-gray-100 rounded-lg text-sm text-gray-700">
                                    <span className="font-bold block text-lg text-gray-900">{seller.farmType || "Various"}</span>
                                    Farm Type
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={handleToggleSave}
                                className={`px-6 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${isSaved
                                    ? "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100"
                                    : "bg-gray-900 text-white hover:bg-gray-800 shadow-lg hover:shadow-xl"
                                    }`}
                            >
                                <Heart className={`w-5 h-5 ${isSaved ? "fill-current" : ""}`} />
                                {isSaved ? "Unsave Seller" : "Save Seller"}
                            </button>
                            <button className="px-6 py-2.5 bg-white border border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors">
                                Contact Seller
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Listings Section */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Current Listings</h2>
                    {/* View Toggle could go here */}
                </div>

                {listings.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-2xl border border-gray-100 shadow-sm">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <ListIcon className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">No Active Listings</h3>
                        <p className="text-gray-500">This seller currently has no crops listed.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                        {listings.map((item) => (
                            <Link
                                href={`/dashboard/buyer/listings/${item._id}`}
                                key={item._id}
                                className="group bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full"
                            >
                                {/* Image */}
                                <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                                    <Image
                                        src={item.images?.[0] || "/placeholder-crop.jpg"}
                                        alt={item.commodity}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                        unoptimized
                                    />
                                    <div className="absolute top-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-white text-xs font-bold">
                                        {item.category}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-4 flex flex-col flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors">
                                                {item.commodity}
                                            </h3>
                                            <p className="text-sm text-gray-500 font-medium">{item.variety}</p>
                                        </div>
                                    </div>

                                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-50">
                                        <div>
                                            <p className="text-xs text-gray-400 font-medium mb-0.5">Price</p>
                                            <p className="text-lg font-black text-blue-600">₹{item.pricePerUnit}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs text-gray-400 font-medium mb-0.5">Quantity</p>
                                            <p className="text-sm font-bold text-gray-700">{item.quantity} {item.unit}</p>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
