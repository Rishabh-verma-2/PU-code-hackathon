"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { listingService } from "@/services/listingService";
import { ArrowLeft, MapPin, Package, Calendar, Edit, Trash2, Tag, Scale, Info, Truck, ChevronLeft, ChevronRight } from "lucide-react";
import toast from "react-hot-toast";

export default function ListingDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [listing, setListing] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isDeleting, setIsDeleting] = useState(false);

    // Image Carousel State
    const [currImageIndex, setCurrImageIndex] = useState(0);
    const [touchStart, setTouchStart] = useState(0);
    const [touchEnd, setTouchEnd] = useState(0);

    const nextImage = () => {
        if (!listing?.images) return;
        setCurrImageIndex((prev) => (prev + 1) % listing.images.length);
    };

    const prevImage = () => {
        if (!listing?.images) return;
        setCurrImageIndex((prev) => (prev - 1 + listing.images.length) % listing.images.length);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStart(e.targetTouches[0].clientX);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const handleTouchEnd = () => {
        if (!touchStart || !touchEnd) return;

        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > 50;
        const isRightSwipe = distance < -50;

        if (isLeftSwipe) {
            nextImage();
        }
        if (isRightSwipe) {
            prevImage();
        }

        setTouchStart(0);
        setTouchEnd(0);
    };

    useEffect(() => {
        const fetchListing = async () => {
            try {
                if (params.id) {
                    const data = await listingService.getListingById(params.id as string);
                    if (data.success) {
                        setListing(data.data);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch listing details", error);
                toast.error("Failed to load listing details");
            } finally {
                setLoading(false);
            }
        };

        fetchListing();
    }, [params.id]);

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this listing?")) return;

        setIsDeleting(true);
        try {
            const response = await listingService.deleteListing(params.id as string);
            if (response.success) {
                toast.success("Listing deleted successfully");
                router.push("/dashboard/listings");
            }
        } catch (error) {
            console.error("Failed to delete listing", error);
            toast.error("Failed to delete listing");
        } finally {
            setIsDeleting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            </div>
        );
    }

    if (!listing) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Listing Not Found</h2>
                <p className="text-gray-500 mb-6">The listing you are looking for does not exist or has been removed.</p>
                <Link href="/dashboard/listings" className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    Back to Listings
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-24 md:pb-8">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-20">
                <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/dashboard/listings" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <ArrowLeft className="w-5 h-5 text-gray-600" />
                        </Link>
                        <h1 className="text-lg font-bold text-gray-900 line-clamp-1">Listing Details</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <Link
                            href={`/dashboard/listings/edit/${listing._id}`}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
                        >
                            <Edit className="w-4 h-4" />
                            <span className="hidden sm:inline">Edit</span>
                        </Link>
                        <button
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium disabled:opacity-50"
                        >
                            {isDeleting ? (
                                <span className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></span>
                            ) : (
                                <Trash2 className="w-4 h-4" />
                            )}
                            <span className="hidden sm:inline">Delete</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Left Column: Images & Status */}
                    <div className="md:col-span-1 space-y-4">
                        <div
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden aspect-[4/3] relative group select-none touch-pan-y"
                            onTouchStart={handleTouchStart}
                            onTouchMove={handleTouchMove}
                            onTouchEnd={handleTouchEnd}
                        >
                            {listing.images && listing.images.length > 0 ? (
                                <>
                                    <img
                                        src={listing.images[currImageIndex]}
                                        alt={`${listing.variety} - Image ${currImageIndex + 1}`}
                                        className="w-full h-full object-cover transition-opacity duration-300"
                                    />

                                    {/* Navigation Buttons (Only if > 1 image) */}
                                    {listing.images.length > 1 && (
                                        <>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                                                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-1.5 rounded-full backdrop-blur-sm transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
                                            >
                                                <ChevronLeft className="w-5 h-5" />
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-1.5 rounded-full backdrop-blur-sm transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
                                            >
                                                <ChevronRight className="w-5 h-5" />
                                            </button>

                                            {/* Dots Indicator */}
                                            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                                                {listing.images.map((_: any, idx: number) => (
                                                    <div
                                                        key={idx}
                                                        className={`w-1.5 h-1.5 rounded-full transition-all ${idx === currImageIndex ? "bg-white w-3" : "bg-white/50"
                                                            }`}
                                                    />
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </>
                            ) : (
                                <div className="w-full h-full bg-green-50 flex items-center justify-center text-4xl">
                                    🌾
                                </div>
                            )}
                            <div className="absolute top-2 left-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm ${listing.status === 'available' ? 'bg-green-600' :
                                    listing.status === 'sold' ? 'bg-red-500' : 'bg-orange-500'
                                    }`}>
                                    {listing.status === 'available' ? 'Active' : listing.status}
                                </span>
                            </div>
                        </div>

                        {/* Thumbnail Gallery */}
                        {listing.images && listing.images.length > 1 && (
                            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x">
                                {listing.images.map((img: string, idx: number) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrImageIndex(idx)}
                                        className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all snap-start ${currImageIndex === idx ? "border-green-600 ring-2 ring-green-100 opacity-100" : "border-transparent opacity-60 hover:opacity-100 bg-gray-100"
                                            }`}
                                    >
                                        <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Additional Listing Info Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 space-y-4">
                            <div className="flex items-center justify-between py-2 border-b border-gray-50">
                                <span className="text-gray-500 text-sm flex items-center gap-2">
                                    <Calendar className="w-4 h-4" /> Listed On
                                </span>
                                <span className="text-gray-900 font-medium text-sm">
                                    {new Date(listing.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            <div className="flex items-center justify-between py-2 border-b border-gray-50">
                                <span className="text-gray-500 text-sm flex items-center gap-2">
                                    <Tag className="w-4 h-4" /> Quality
                                </span>
                                <span className="text-gray-900 font-medium text-sm">
                                    Grade {listing.qualityGrade || 'A'}
                                </span>
                            </div>
                            <div className="flex items-center justify-between py-2">
                                <span className="text-gray-500 text-sm flex items-center gap-2">
                                    <Truck className="w-4 h-4" /> Delivery
                                </span>
                                <span className="text-gray-900 font-medium text-sm">
                                    {listing.deliveryRadius > 0 ? `${listing.deliveryRadius} km Radius` : 'Pickup Only'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Details */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-gray-900 mb-1">{listing.variety} {listing.commodity}</h2>
                                <p className="text-gray-500 flex items-center gap-1.5 text-sm">
                                    <MapPin className="w-4 h-4" /> {listing.location}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                                    <p className="text-green-600 text-xs font-bold uppercase tracking-wide mb-1 flex items-center gap-1">
                                        <Scale className="w-3.5 h-3.5" /> Quantity
                                    </p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {listing.quantity} <span className="text-sm font-medium text-gray-500">{listing.unit}</span>
                                    </p>
                                </div>
                                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                                    <p className="text-blue-600 text-xs font-bold uppercase tracking-wide mb-1 flex items-center gap-1">
                                        <Tag className="w-3.5 h-3.5" /> Price
                                    </p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        ₹ {listing.pricePerUnit} <span className="text-sm font-medium text-gray-500">/ {listing.unit === 'Quintal' ? 'Qtl' : 'Kg'}</span>
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                                    <Info className="w-4 h-4 text-green-600" /> Description
                                </h3>
                                <p className="text-gray-600 leading-relaxed text-sm">
                                    {listing.description || "No description provided."}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
