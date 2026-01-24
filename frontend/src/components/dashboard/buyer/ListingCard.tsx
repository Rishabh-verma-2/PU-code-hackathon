"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

interface ListingCardProps {
    listing: {
        id: number | string;
        name: string;
        variety: string;
        price: string;
        unit: string;
        quantity: number;
        seller: string;
        location: string;
        image: string;
        postedAt: string;
        status?: string;
        verified?: boolean;
    };
    className?: string;
}

export default function ListingCard({ listing, className = "" }: ListingCardProps) {
    const { addToCart, items } = useCart();
    const [isAdded, setIsAdded] = useState(false);

    // Check if item is already in cart
    const isInCart = items.some(item => item.id === listing.id.toString());

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (isInCart) {
            const toast = require('react-hot-toast').default;
            toast.error("This listing is already in your cart");
            return;
        }

        addToCart({
            id: listing.id.toString(),
            name: `${(listing.variety && listing.variety !== 'undefined') ? listing.variety : ''} ${(listing.name && listing.name !== 'undefined') ? listing.name : 'Crop'}`.trim(),
            price: listing.price,
            quantity: 1,
            image: listing.image,
            seller: listing.seller,
            location: listing.location
        });

        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 3000);
    };
    return (
        <Link href={`/dashboard/buyer/listings/${listing.id}`} className={`block bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group ${className}`}>
            {/* Image Section */}
            <div className="relative aspect-[4/3] w-full bg-gray-100">
                <Image
                    src={listing.image}
                    alt={listing.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    unoptimized
                />

                {/* Status Badge */}
                <div className={`absolute bottom-2 left-2 px-2 py-0.5 text-white text-[10px] font-bold rounded shadow-sm ${listing.status === 'Featured' ? 'bg-[#00b207]' :
                    listing.status === 'Low Stock' ? 'bg-orange-500' :
                        'bg-blue-500'
                    }`}>
                    {listing.status || 'Active'}
                </div>

                {/* Wishlist Heart Icon */}
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        // TODO: Add to wishlist logic
                    }}
                    className="absolute bottom-2 right-2 w-7 h-7 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors shadow-sm z-10"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                </button>
            </div>

            {/* Content Section */}
            <div className="p-3">
                {/* Date & Trusted Badge */}
                <div className="flex items-start justify-between mb-2">
                    <div className="text-xs text-gray-500 font-medium">
                        <p>{listing.postedAt}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-green-50 px-1.5 py-0.5 rounded border border-green-100">
                        <div className="bg-green-500 rounded-full p-0.5">
                            <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                        <span className="text-[10px] font-bold text-green-700">Trusted</span>
                    </div>
                </div>

                <h3 className="text-sm font-bold text-gray-900 line-clamp-2 min-h-[40px] leading-tight mb-1">{listing.variety} {listing.name}</h3>

                <div className="mt-2 mb-2">
                    <span className="text-base font-bold text-gray-900">₹ {listing.price} <span className="text-xs font-normal text-gray-500">/{listing.unit}</span></span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                    <span className="line-clamp-1 font-medium">{listing.seller}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    <span className="line-clamp-1">{listing.location}</span>
                </div>

                <button
                    onClick={handleAddToCart}
                    disabled={isAdded}
                    className={`block w-full text-center text-xs font-bold py-2 rounded-lg transition-all duration-300 transform active:scale-95 ${isInCart ? 'bg-blue-600 hover:bg-blue-700 text-white' : // Kept look consistent
                        isAdded
                            ? 'bg-green-600 text-white hover:bg-green-700'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
                >
                    {isAdded ? (
                        <span className="flex items-center justify-center gap-1">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                            Added
                        </span>
                    ) : "Add to Cart"}
                </button>
            </div>
        </Link>
    );
}
