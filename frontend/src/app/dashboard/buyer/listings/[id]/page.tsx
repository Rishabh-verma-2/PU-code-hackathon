"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, MapPin, Star, ShieldCheck, Truck, Scale, Calendar, Award, ShoppingCart, TrendingUp, Zap, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { listingService } from "@/services/listingService";
import { formatDistanceToNow } from "date-fns";
import PriceTrendModal from "@/components/dashboard/buyer/PriceTrendModal";
import SellerProfileModal from "@/components/dashboard/buyer/SellerProfileModal"; // Import Modal
import { useCart } from "@/context/CartContext";

export default function ListingDetailsPage() {
    const params = useParams();
    const id = params?.id as string;
    const router = useRouter();
    const [isTrendModalOpen, setIsTrendModalOpen] = useState(false);
    const [isSellerModalOpen, setIsSellerModalOpen] = useState(false); // Modal State
    const { addToCart } = useCart();
    const [listing, setListing] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    useEffect(() => {
        const fetchListing = async () => {
            try {
                const response = await listingService.getListingById(id);
                // Check multiple possible response structures to be safe
                const listingData = response.data || response.listing || response;

                if (listingData) {
                    const images = listingData.images && listingData.images.length > 0 ? listingData.images : ["/placeholder-crop.jpg"];
                    setListing({
                        id: listingData._id,
                        name: listingData.commodity,
                        variety: listingData.variety,
                        price: listingData.pricePerUnit,
                        unit: listingData.unit,
                        quantity: listingData.quantity,
                        seller: listingData.farmer?.name || "Verified Farmer",
                        location: listingData.location || "Location not specified",
                        state: listingData.farmer?.location?.state || "India", // Fallback state
                        category: listingData.category || "Vegetables",
                        images: images,
                        description: listingData.description || "No description available.",
                        harvestDate: listingData.harvestDate ? new Date(listingData.harvestDate).toLocaleDateString() : "Not specified",
                        shelfLife: listingData.shelfLife ? `${listingData.shelfLife} Days` : "Not specified",
                        postedAt: listingData.createdAt ? formatDistanceToNow(new Date(listingData.createdAt), { addSuffix: true }) : "Recently",
                        status: "Active", // Default
                        rating: "4.8", // Mock
                        distance: "12", // Mock
                        verified: listingData.farmer?.isVerified || false,
                        rawFarmer: listingData.farmer, // Store full object for modal
                    });
                    setSelectedImage(images[0]);
                }
            } catch (error) {
                console.error("Failed to load listing details", error);
            } finally {
                setIsLoading(false);
            }
        };

        if (id) {
            fetchListing();
        }
    }, [id]);

    const handlePrevImage = () => {
        if (!listing || !listing.images) return;
        const currentIndex = listing.images.indexOf(selectedImage || listing.images[0]);
        const prevIndex = currentIndex === 0 ? listing.images.length - 1 : currentIndex - 1;
        setSelectedImage(listing.images[prevIndex]);
    };

    const handleNextImage = () => {
        if (!listing || !listing.images) return;
        const currentIndex = listing.images.indexOf(selectedImage || listing.images[0]);
        const nextIndex = currentIndex === listing.images.length - 1 ? 0 : currentIndex + 1;
        setSelectedImage(listing.images[nextIndex]);
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen pb-20">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!listing) {
        return (
            <div className="p-6 text-center pt-20">
                <h1 className="text-2xl font-bold text-gray-800">Listing Not Found</h1>
                <p className="text-gray-500 mt-2">The listing you are looking for does not exist or has been removed.</p>
                <Link href="/dashboard/buyer/listings" className="text-blue-600 hover:underline mt-6 inline-block font-medium">
                    ← Back to Listings
                </Link>
            </div>
        );
    }

    // Mock trend data for modal (using real price)
    const trendData = {
        name: `${listing.variety} ${listing.name}`,
        price: String(listing.price || 0),
        unit: listing.unit,
        trend: 'up' as const,
        updatedAt: 'Just now',
        location: listing.location,
        state: listing.state,
        category: listing.category
    };

    // Calculate Total Value based on Listing Price (or Market Price if implemented)
    // The user requested to "show the price as calculated value" based on Mandi Price
    // For now we use the listing price as the source of truth for the transaction, 
    // but we display the total value clearly.
    const totalValue = (parseFloat(listing.price) * listing.quantity).toLocaleString();

    return (
        <div className="p-4 md:p-8 pb-24 max-w-6xl mx-auto space-y-6">
            {/* Back Button */}
            <Link href="/dashboard/buyer/listings" className="inline-flex items-center text-gray-500 hover:text-blue-600 transition-colors font-medium">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Listings
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column: Images */}
                <div className="space-y-4">
                    <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-sm border border-gray-100 bg-gray-50 group">
                        <Image
                            src={selectedImage || listing.images[0]}
                            alt={listing.name}
                            fill
                            className="object-cover"
                            priority
                            unoptimized
                        />
                        {/* Status Badge */}
                        <div className={`absolute top-4 left-4 px-3 py-1 text-white text-xs font-bold rounded-full shadow-md z-10 ${listing.status === 'Featured' ? 'bg-[#00b207]' :
                            listing.status === 'Low Stock' ? 'bg-orange-500' :
                                'bg-blue-500'
                            }`}>
                            {listing.status || 'Active'}
                        </div>

                        {/* Navigation Arrows */}
                        {listing.images.length > 1 && (
                            <>
                                <button
                                    onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}
                                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg backdrop-blur-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all z-10"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleNextImage(); }}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg backdrop-blur-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all z-10"
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </>
                        )}
                    </div>
                    {/* Thumbnails */}
                    {listing.images.length > 1 && (
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {listing.images.map((img: string, index: number) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImage(img)}
                                    className={`relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${selectedImage === img ? 'border-blue-600 ring-2 ring-blue-100' : 'border-transparent hover:border-gray-300'
                                        }`}
                                >
                                    <Image
                                        src={img}
                                        alt={`${listing.name} ${index + 1}`}
                                        fill
                                        className="object-cover"
                                        unoptimized
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right Column: Details */}
                <div className="space-y-6">
                    <div>
                        <div className="flex items-start justify-between">
                            <div>
                                <h1 className="text-3xl font-extrabold text-gray-900">{listing.variety} {listing.name}</h1>
                                <p className="text-gray-500 mt-1 flex items-center gap-1">
                                    <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide">{listing.category}</span>
                                    <span>•</span>
                                    <span>Posted {listing.postedAt}</span>
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 flex items-end justify-between">
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-black text-blue-600">₹ {listing.price}</span>
                                <span className="text-lg text-gray-500 font-medium">/ {listing.unit}</span>
                            </div>
                            <button
                                onClick={() => setIsTrendModalOpen(true)}
                                className="flex items-center gap-1.5 text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-sm font-bold transition-all border border-blue-200 shadow-sm animate-pulse"
                            >
                                <TrendingUp className="w-4 h-4" />
                                Price History
                            </button>
                        </div>
                    </div>

                    {/* Seller Card - Clickable to Open Modal */}
                    <div
                        onClick={() => router.push(`/dashboard/buyer/sellers/${listing.rawFarmer?._id || '#'}`)}
                        className="block bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:border-blue-300 hover:shadow-md transition-all group cursor-pointer"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide group-hover:text-blue-600 transition-colors">Seller Information</h3>
                            <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                                <ShieldCheck className="w-4 h-4" />
                                <span className="text-xs font-bold">Verified Farmer</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition-colors relative overflow-hidden">
                                {listing.rawFarmer?.profilePicture ? (
                                    <Image
                                        src={listing.rawFarmer.profilePicture}
                                        alt={listing.seller}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    listing.seller.charAt(0)
                                )}
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 group-hover:text-blue-700 transition-colors">{listing.seller}</p>
                                <div className="flex items-center gap-3 text-sm text-gray-500 mt-0.5">
                                    <span className="flex items-center gap-1">
                                        <MapPin className="w-3.5 h-3.5" />
                                        {listing.location}
                                    </span>
                                    <span className="flex items-center gap-1 text-yellow-500">
                                        <Star className="w-3.5 h-3.5 fill-current" />
                                        {listing.rating}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Delivery Options */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3">Delivery Options</h3>
                        <div className="space-y-3">
                            <div className="flex items-center gap-4 p-3 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50/30 transition-colors cursor-pointer group">
                                <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-blue-100 text-gray-600 group-hover:text-blue-600 transition-colors">
                                    <Truck className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center mb-0.5">
                                        <p className="font-bold text-gray-900">Standard Delivery</p>
                                        <span className="text-sm font-bold text-green-600">Free</span>
                                    </div>
                                    <p className="text-xs text-gray-500 flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> 3-5 Business Days
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-3 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50/30 transition-colors cursor-pointer group">
                                <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-blue-100 text-gray-600 group-hover:text-blue-600 transition-colors">
                                    <Zap className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center mb-0.5">
                                        <p className="font-bold text-gray-900">Express Delivery</p>
                                        <span className="text-sm font-bold text-gray-900">₹ 450</span>
                                    </div>
                                    <p className="text-xs text-gray-500 flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> 1-2 Business Days
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Specifications Grid */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 mb-1">
                                <Scale className="w-4 h-4" />
                                <span className="text-xs font-medium">Total Quantity</span>
                            </div>
                            <p className="font-bold text-gray-900">{listing.quantity} {listing.unit}</p>
                        </div>
                        <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
                            <div className="flex items-center gap-2 text-blue-500 mb-1">
                                <TrendingUp className="w-4 h-4" />
                                <span className="text-xs font-medium">Total Value</span>
                            </div>
                            <p className="font-bold text-blue-700">₹ {totalValue}</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 mb-1">
                                <Calendar className="w-4 h-4" />
                                <span className="text-xs font-medium">Harvest Date</span>
                            </div>
                            <p className="font-bold text-gray-900">{listing.harvestDate}</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 mb-1">
                                <Award className="w-4 h-4" />
                                <span className="text-xs font-medium">Quality/Grade</span>
                            </div>
                            <p className="font-bold text-gray-900">{listing.variety}</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 mb-1">
                                <Truck className="w-4 h-4" />
                                <span className="text-xs font-medium">Shelf Life</span>
                            </div>
                            <p className="font-bold text-gray-900">{listing.shelfLife}</p>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Description</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            {listing.description}
                        </p>
                    </div>

                    {/* Action Buttons - Sticky Bottom on Mobile */}
                    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 md:static md:bg-transparent md:border-0 md:shadow-none md:p-0">
                        <div className="flex gap-4 max-w-6xl mx-auto">
                            <button
                                onClick={() => {
                                    addToCart({
                                        id: listing._id || listing.id,
                                        name: `${listing.variety || ''} ${listing.commodity}`,
                                        price: listing.pricePerUnit,
                                        quantity: 1,
                                        image: listing.images?.[0] || '',
                                        seller: listing.farmer?.name || 'Seller',
                                        location: listing.location
                                    });
                                }}
                                className="flex-1 bg-white border-2 border-green-600 text-green-700 font-bold py-3.5 rounded-xl hover:bg-green-50 transition-colors flex items-center justify-center gap-2"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                Add to Cart
                            </button>
                            <button
                                onClick={() => {
                                    const itemData = {
                                        id: listing.id, // Use listing.id from state
                                        name: `${listing.variety || ''} ${listing.name}`, // Use listing.name (commodity)
                                        price: listing.price, // Use listing.price (pricePerUnit)
                                        quantity: 1,
                                        maxQuantity: listing.quantity, // Pass actual available stock
                                        image: listing.images?.[0] || '',
                                        seller: listing.seller || 'Seller', // Use listing.seller
                                        location: listing.location
                                    };
                                    router.push(`/dashboard/buyer/checkout?item=${encodeURIComponent(JSON.stringify(itemData))}`);
                                }}
                                className="flex-1 bg-[#00b207] text-white font-bold py-3.5 rounded-xl hover:bg-[#009906] transition-colors shadow-lg shadow-green-200 flex items-center justify-center gap-2"
                            >
                                <Zap className="w-5 h-5" />
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Price Trend Modal */}
            <PriceTrendModal
                isOpen={isTrendModalOpen}
                onClose={() => setIsTrendModalOpen(false)}
                crop={trendData}
            />

            {/* Seller Profile Modal */}
            <SellerProfileModal
                isOpen={isSellerModalOpen}
                onClose={() => setIsSellerModalOpen(false)}
                seller={listing.rawFarmer}
            />
        </div>
    );
}
