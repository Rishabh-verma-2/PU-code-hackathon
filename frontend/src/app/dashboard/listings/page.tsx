"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { listingService } from "@/services/listingService";
import { authService } from "@/services/authService";
import { mandiService } from "@/services/mandiService";
import axios from "axios";

// Types
interface Listing {
    _id: string;
    farmer: string;
    commodity: string; // Changed to string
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

import AddListingModal from "@/components/dashboard/farmer/AddListingModal";

export default function ManageListingsPage() {
    const [listings, setListings] = useState<Listing[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingListing, setEditingListing] = useState<Listing | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const [deleteConfirmation, setDeleteConfirmation] = useState<string | null>(null);

    // Initial Fetch
    useEffect(() => {
        fetchData();
        // Commodity fetching is now handled inside the modal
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
    const handleAddNew = async () => {
        setEditingListing(null);
        setIsModalOpen(true);
    };

    const handleEdit = (listing: Listing) => {
        setEditingListing(listing);
        setIsModalOpen(true);
    };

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

    const handleModalClose = () => {
        setIsModalOpen(false);
        fetchData(); // Refresh list on close
    };

    const filteredListings = listings.filter(l => {
        const varietyMatch = l.variety?.toLowerCase().includes(searchQuery.toLowerCase());
        const commodityMatch = l.commodity?.toLowerCase().includes(searchQuery.toLowerCase()); // String check
        return varietyMatch || commodityMatch;
    });

    return (
        <div className="p-4 md:p-6 pb-24 space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Link href="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Manage Listings</h1>
                        <p className="text-sm text-gray-500">Add, edit, and track your crop listings</p>
                    </div>
                </div>

                <Link
                    href="/dashboard/listings/add"
                    className="bg-[#00b207] hover:bg-[#009906] text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-all shadow-sm hover:shadow-md"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                    Add New Listing
                </Link>
            </div>

            {/* Content */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
                </div>
            ) : error ? (
                <div className="text-center py-10 text-red-500">{error}</div>
            ) : (
                <>
                    {/* Listings Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {filteredListings.length > 0 ? (
                            filteredListings.map(listing => (
                                <div key={listing._id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group flex flex-col">
                                    {/* Image Section */}
                                    <div className="relative aspect-[4/3] w-full bg-gray-100 group">
                                        {listing.images && listing.images.length > 0 ? (
                                            <img src={listing.images[0]} alt={listing.variety} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className={`w-full h-full bg-green-50 flex items-center justify-center text-4xl`}>
                                                🌱
                                            </div>
                                        )}

                                        {/* Status Badge */}
                                        <div className={`absolute bottom-2 left-2 px-2 py-0.5 text-white text-[10px] font-bold rounded shadow-sm ${listing.status === 'available' ? 'bg-[#00b207]' : 'bg-red-500'
                                            }`}>
                                            {listing.status === 'available' ? 'Active' : listing.status}
                                        </div>

                                        {/* Edit/Delete Overlay */}
                                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                                            <Link
                                                href={`/dashboard/listings/edit/${listing._id}`}
                                                className="p-2 bg-white text-gray-700 rounded-full hover:text-green-600 hover:scale-110 transition-all shadow-lg"
                                                title="Edit Listing"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(listing._id)}
                                                className="p-2 bg-white text-gray-700 rounded-full hover:text-red-500 hover:scale-110 transition-all shadow-lg"
                                                title="Delete Listing"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="p-4 flex-1 flex flex-col">
                                        <h3 className="text-sm font-bold text-gray-800 line-clamp-2 min-h-[40px] leading-tight mb-1">
                                            {listing.variety} {listing.commodity || 'Unknown Crop'}
                                        </h3>

                                        <div className="mt-auto mb-2">
                                            <span className="text-lg font-bold text-gray-900">₹ {listing.pricePerUnit} /- <span className="text-xs font-normal text-gray-500">{listing.unit}</span></span>
                                        </div>

                                        <div className="flex items-center justify-between mt-1 text-xs text-gray-500">
                                            <span>{listing.quantity} {listing.unit} Avl.</span>
                                            <span>{new Date(listing.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full py-16 flex flex-col items-center justify-center text-gray-400 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                                <span className="text-4xl mb-4 opacity-50">🌾</span>
                                <p className="text-lg font-medium">No listings found</p>
                                <p className="text-sm">Add your first crop listing to start selling.</p>
                            </div>
                        )}
                    </div>
                </>
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirmation && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl p-6 text-center">
                        <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Listing?</h3>
                        <p className="text-gray-500 mb-6">Are you sure you want to delete this listing?</p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeleteConfirmation(null)}
                                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="flex-1 py-2.5 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
