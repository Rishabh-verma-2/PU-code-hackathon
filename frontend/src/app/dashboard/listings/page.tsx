"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useRouter } from "next/navigation";
import { listingService } from "@/services/listingService";
import { authService } from "@/services/authService";
import { mandiService } from "@/services/mandiService";
import axios from "axios";

// Types
interface Listing {
    _id: string;
    farmer: string;
    commodity: string;
    variety: string;
    quantity: number;
    pricePerUnit: number;
    unit: string;
    location: string;
    description?: string;
    qualityGrade: string;
    images: string[];
    status: 'available' | 'matched' | 'sold';
    isActive: boolean;
    createdAt: string;
}

export default function ManageListingsPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const [listings, setListings] = useState<Listing[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const [deleteConfirmation, setDeleteConfirmation] = useState<string | null>(null);

    // Initial Fetch
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const data = await listingService.getMyListings();
            if (data.success) {
                setListings(data.data);
            }
        } catch (err: any) {
            setError(err.message || "Failed to load listings");
        } finally {
            setLoading(false);
        }
    };

    // Handlers
    const handleDelete = (id: string) => {
        setDeleteConfirmation(id);
    };

    const confirmDelete = async () => {
        if (!deleteConfirmation) return;
        try {
            await listingService.deleteListing(deleteConfirmation);
            setListings(listings.filter(l => l._id !== deleteConfirmation));
            setDeleteConfirmation(null);
        } catch (err: any) {
            alert(err.message || "Failed to delete");
        }
    };




    const filteredListings = listings.filter(l => {
        const varietyMatch = l.variety?.toLowerCase().includes(searchQuery.toLowerCase());
        const commodityMatch = l.commodity?.toLowerCase().includes(searchQuery.toLowerCase());
        return varietyMatch || commodityMatch;
    });

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'Active': return t("listings.filter.active");
            case 'Low Stock': return t("listings.filter.lowStock");
            case 'Sold Out': return t("listings.filter.soldOut");
            default: return status;
        }
    };

    return (
        <div className="p-4 md:p-6 pb-24 space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Link href="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{t("listings.title")}</h1>
                        <p className="text-sm text-gray-500">{t("listings.subtitle")}</p>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => router.push('/dashboard/listings/add')}
                        className="bg-[#00b207] hover:bg-[#009906] text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-all shadow-sm hover:shadow-md"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                        {t("listings.addNew")}
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex-1 relative">
                    <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    <input
                        type="text"
                        placeholder={t("listings.search")}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500 text-gray-700"
                    />
                </div>
                <div className="w-full md:w-48">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500 text-gray-700 bg-white"
                    >
                        <option value="All">{t("listings.filter.all")}</option>
                        <option value="Active">{t("listings.filter.active")}</option>
                        <option value="Low Stock">{t("listings.filter.lowStock")}</option>
                        <option value="Sold Out">{t("listings.filter.soldOut")}</option>
                    </select>
                </div>
            </div>

            {/* Listings Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {listings.length > 0 ? (
                    filteredListings.map(listing => (
                        <div
                            key={listing._id}
                            onClick={() => router.push(`/dashboard/listings/${listing._id}`)}
                            className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group flex flex-col cursor-pointer"
                        >
                            {/* Image Section */}
                            <div className="relative aspect-4/3 w-full bg-gray-100 group">
                                {listing.images && listing.images.length > 0 ? (
                                    <img src={listing.images[0]} alt={listing.variety} className="w-full h-full object-cover" />
                                ) : (
                                    <div className={`w-full h-full bg-green-50 flex items-center justify-center text-5xl`}>
                                        🌱
                                    </div>
                                )}

                                {/* Featured Badge */}
                                <div className={`absolute bottom-2 left-2 px-2 py-0.5 text-white text-[10px] font-bold rounded shadow-sm ${listing.status === 'available' ? 'bg-[#00b207]' :
                                    listing.status === 'sold' ? 'bg-red-500' : 'bg-orange-500'
                                    }`}>
                                    {listing.status === 'available' ? t("listings.badge.featured") : getStatusLabel(listing.status)}
                                </div>

                                {/* Edit/Delete Buttons Removed (Delegated to Detail Page) */}
                            </div>

                            {/* Content Section */}
                            <div className="p-4 flex-1 flex flex-col">
                                {/* Date & Badge Row */}
                                <div className="flex items-start justify-between mb-2">
                                    <div className="text-xs text-gray-500 font-medium">
                                        {listing.createdAt ? (
                                            <>
                                                <p>{new Date(listing.createdAt).toLocaleDateString()}</p>
                                            </>
                                        ) : (
                                            <>
                                                <p>12 Jan</p>
                                                <p>2025</p>
                                            </>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-1 bg-green-50 px-1.5 py-0.5 rounded border border-green-100">
                                        <div className="bg-green-500 rounded-full p-0.5">
                                            <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                        </div>
                                        <span className="text-[10px] font-bold text-green-700">{t("listings.badge.trusted")}</span>
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="text-sm font-bold text-gray-800 line-clamp-2 min-h-[40px] leading-tight mb-1">
                                    {listing.variety} {listing.commodity} {t("listings.forSale")}
                                </h3>

                                {/* Price */}
                                <div className="mt-auto mb-2">
                                    <span className="text-lg font-bold text-gray-900">₹ {listing.pricePerUnit} /- <span className="text-xs font-normal text-gray-500">{listing.unit}</span></span>
                                </div>

                                {/* Seller & Location */}
                                <div className="flex items-end justify-between mt-1">
                                    <div>
                                        <p className="text-xs font-bold text-gray-700">{t("listings.you")}</p>
                                        <div className="flex items-center gap-1 text-gray-400 mt-0.5">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                            <span className="text-[10px]">{listing.location || 'Nashik, Maharashtra'}</span>
                                        </div>
                                    </div>
                                    {/* Action Buttons Removed */}
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-16 flex flex-col items-center justify-center text-gray-400 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                        <span className="text-4xl mb-4 opacity-50">🌾</span>
                        <p className="text-lg font-medium">{t("listings.noListings")}</p>
                        <p className="text-sm">{t("listings.noListingsDesc")}</p>
                    </div>
                )}
            </div>

            {/* Modal */}


            {/* Delete Confirmation Modal */}
            {deleteConfirmation && (
                <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl p-6 text-center">
                        <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{t("listings.deleteModal.title")}</h3>
                        <p className="text-gray-500 mb-6">{t("listings.deleteModal.desc")}</p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeleteConfirmation(null)}
                                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition-colors"
                            >
                                {t("listings.deleteModal.cancel")}
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="flex-1 py-2.5 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30"
                            >
                                {t("listings.deleteModal.confirm")}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div >
    );
}
