"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
<<<<<<< HEAD
import { useLanguage } from "@/context/LanguageContext";
=======
import { useRouter } from "next/navigation";
import { listingService } from "@/services/listingService";
import { authService } from "@/services/authService";
import { mandiService } from "@/services/mandiService";
import axios from "axios";
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4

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

export default function ManageListingsPage() {
<<<<<<< HEAD
    const { t } = useLanguage();
    const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingListing, setEditingListing] = useState<Listing | null>(null);
=======
    const router = useRouter();
    const [listings, setListings] = useState<Listing[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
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
        const commodityMatch = l.commodity?.toLowerCase().includes(searchQuery.toLowerCase()); // String check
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

                <Link
                    href="/dashboard/listings/add"
                    className="bg-[#00b207] hover:bg-[#009906] text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-all shadow-sm hover:shadow-md"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
<<<<<<< HEAD
                    {t("listings.addNew")}
                </button>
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
                {filteredListings.length > 0 ? (
                    filteredListings.map(listing => (
                        <div key={listing.id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group flex flex-col">
                            {/* Image Section */}
                            <div className="relative aspect-4/3 w-full bg-gray-100 group">
                                {listing.image ? (
                                    <img src={listing.image} alt={listing.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className={`w-full h-full ${listing.imageColor} flex items-center justify-center text-5xl`}>
                                        {listing.icon}
                                    </div>
                                )}

                                {/* Featured Badge */}
                                <div className={`absolute bottom-2 left-2 px-2 py-0.5 text-white text-[10px] font-bold rounded shadow-sm ${listing.status === 'Active' ? 'bg-[#00b207]' :
                                    listing.status === 'Sold Out' ? 'bg-red-500' : 'bg-orange-500'
                                    }`}>
                                    {listing.status === 'Active' ? t("listings.badge.featured") : getStatusLabel(listing.status)}
                                </div>

                                {/* Edit/Delete Overlay (Visible on Hover) */}
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                                    <button
                                        onClick={() => handleEdit(listing)}
                                        className="p-2 bg-white text-gray-700 rounded-full hover:text-green-600 hover:scale-110 transition-all shadow-lg"
                                        title={t("listings.edit")}
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                    </button>
                                    <button
                                        onClick={() => handleDelete(listing.id)}
                                        className="p-2 bg-white text-gray-700 rounded-full hover:text-red-500 hover:scale-110 transition-all shadow-lg"
                                        title={t("listings.delete")}
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                    </button>
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="p-4 flex-1 flex flex-col">
                                {/* Date & Badge Row */}
                                <div className="flex items-start justify-between mb-2">
                                    <div className="text-xs text-gray-500 font-medium">
                                        {listing.listedDate ? (
                                            <>
                                                <p>{listing.listedDate.split(' ')[0]} {listing.listedDate.split(' ')[1]}</p>
                                                <p>{listing.listedDate.split(' ')[2]}</p>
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
                                    {listing.variety} {listing.name} {t("listings.forSale")}
                                </h3>

                                {/* Price */}
                                <div className="mt-auto mb-2">
                                    <span className="text-lg font-bold text-gray-900">₹ {listing.price} /- <span className="text-xs font-normal text-gray-500">{listing.unit === 'quintal' ? 'Quintal' : 'Kg'}</span></span>
                                </div>

                                {/* Seller & Location */}
                                <div className="flex items-end justify-between mt-1">
                                    <div>
                                        <p className="text-xs font-bold text-gray-700">{t("listings.you")}</p>
                                        <div className="flex items-center gap-1 text-gray-400 mt-0.5">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                            <span className="text-[10px]">Nashik, Maharashtra</span>
                                        </div>
                                    </div>
                                    {/* Action Buttons */}
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => handleEdit(listing)}
                                            className="text-xs text-green-600 font-bold hover:underline"
                                        >
                                            {t("listings.edit")}
                                        </button>
                                        <button
                                            onClick={() => handleDelete(listing.id)}
                                            className="text-xs text-red-500 font-bold hover:underline"
                                        >
                                            {t("listings.delete")}
                                        </button>
                                    </div>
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
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
                        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h2 className="text-xl font-bold text-gray-900">
                                {editingListing ? t("listings.modal.editTitle") : t("listings.modal.addTitle")}
                            </h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>

                        <form onSubmit={handleSave} className="p-6 space-y-4 overflow-y-auto">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2">
                                    <label className="block text-sm font-bold text-gray-700 mb-1">{t("listings.form.upload")}</label>
                                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            onChange={(e) => {
                                                const files = e.target.files;
                                                if (files && files.length > 0) {
                                                    // Mock creating a URL for preview
                                                    const url = URL.createObjectURL(files[0]);
                                                    setFormData({ ...formData, image: url });
                                                }
                                            }}
                                        />
                                        {formData.image ? (
                                            <div className="relative w-full h-32">
                                                <img
                                                    src={formData.image}
                                                    alt="Preview"
                                                    className="w-full h-full object-contain rounded-md"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        setFormData({ ...formData, image: undefined });
                                                    }}
                                                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                                                </button>
                                            </div>
                                        ) : (
                                            <>
                                                <svg className="w-10 h-10 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                                <p className="text-sm text-gray-500">{t("listings.form.uploadDesc")}</p>
                                                <p className="text-xs text-gray-400 mt-1">{t("listings.form.uploadHint")}</p>
                                            </>
=======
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
                                <div
                                    key={listing._id}
                                    onClick={() => router.push(`/dashboard/listings/${listing._id}`)}
                                    className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group flex flex-col cursor-pointer"
                                >
                                    {/* Image Section */}
                                    <div className="relative aspect-[4/3] w-full bg-gray-100 group">
                                        {listing.images && listing.images.length > 0 ? (
                                            <img src={listing.images[0]} alt={listing.variety} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className={`w-full h-full bg-green-50 flex items-center justify-center text-4xl`}>
                                                🌱
                                            </div>
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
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
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                            </Link>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDelete(listing._id);
                                                }}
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
<<<<<<< HEAD

                                <div className="col-span-2">
                                    <label className="block text-sm font-bold text-gray-700 mb-1">{t("listings.form.cropName")}</label>
                                    <select
                                        required
                                        value={formData.icon === '🌾' ? 'Wheat' : formData.name} // Simple mock logic for demo, ideally free text or better select
                                        onChange={(e) => {
                                            const name = e.target.value;
                                            let icon = '🌾';
                                            let color = 'bg-amber-100 text-amber-700';
                                            if (name.includes('Rice')) { icon = '🍚'; color = 'bg-emerald-100 text-emerald-700'; }
                                            if (name.includes('Corn') || name.includes('Maize')) { icon = '🌽'; color = 'bg-yellow-100 text-yellow-700'; }
                                            if (name.includes('Potato')) { icon = '🥔'; color = 'bg-amber-100 text-amber-700'; }
                                            if (name.includes('Tomato')) { icon = '🍅'; color = 'bg-red-100 text-red-700'; }
                                            if (name.includes('Onion')) { icon = '🧅'; color = 'bg-purple-100 text-purple-700'; }
                                            if (name.includes('Chana')) { icon = '🥜'; color = 'bg-yellow-100 text-yellow-700'; }

                                            setFormData({ ...formData, name, icon, imageColor: color });
                                        }}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
                                    >
                                        <option value="">{t("listings.form.selectCrop")}</option>
                                        <option value="Sharbati Wheat">Sharbati Wheat</option>
                                        <option value="Basmati Rice">Basmati Rice</option>
                                        <option value="Desi Chana">Desi Chana</option>
                                        <option value="Yellow Maize">Yellow Maize</option>
                                        <option value="Potato">Potato</option>
                                        <option value="Red Onion">Red Onion</option>
                                    </select>
                                </div>

                                <div className="col-span-2">
                                    <label className="block text-sm font-bold text-gray-700 mb-1">{t("listings.form.variety")}</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder={t("listings.form.varietyPlaceholder")}
                                        value={formData.variety || ''}
                                        onChange={e => setFormData({ ...formData, variety: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">{t("listings.form.price")}</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder={t("listings.form.pricePlaceholder")}
                                        value={formData.price || ''}
                                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">{t("listings.form.unit")}</label>
                                    <select
                                        value={formData.unit || 'quintal'}
                                        onChange={e => setFormData({ ...formData, unit: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
                                    >
                                        <option value="quintal">{t("listings.form.unit.quintal")}</option>
                                        <option value="kg">{t("listings.form.unit.kg")}</option>
                                        <option value="ton">{t("listings.form.unit.ton")}</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">{t("listings.form.quantity")}</label>
                                    <input
                                        type="number"
                                        required
                                        value={formData.quantity || ''}
                                        onChange={e => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">{t("listings.form.status")}</label>
                                    <select
                                        value={formData.status || 'Active'}
                                        onChange={e => setFormData({ ...formData, status: e.target.value as any })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
                                    >
                                        <option value="Active">{t("listings.filter.active")}</option>
                                        <option value="Low Stock">{t("listings.filter.lowStock")}</option>
                                        <option value="Sold Out">{t("listings.filter.soldOut")}</option>
                                    </select>
                                </div>

                                <div className="col-span-2">
                                    <label className="block text-sm font-bold text-gray-700 mb-1">{t("listings.form.description")}</label>
                                    <textarea
                                        rows={3}
                                        placeholder={t("listings.form.descPlaceholder")}
                                        value={formData.description || ''}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500 resize-none"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition-colors"
                                >
                                    {t("listings.form.cancel")}
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-3 rounded-xl bg-[#00b207] text-white font-bold hover:bg-[#009906] transition-colors shadow-lg shadow-green-500/30"
                                >
                                    {editingListing ? t("listings.form.save") : t("listings.form.create")}
                                </button>
                            </div>
                        </form>
=======
                            ))
                        ) : (
                            <div className="col-span-full py-16 flex flex-col items-center justify-center text-gray-400 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                                <span className="text-4xl mb-4 opacity-50">🌾</span>
                                <p className="text-lg font-medium">No listings found</p>
                                <p className="text-sm">Add your first crop listing to start selling.</p>
                            </div>
                        )}
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
                    </div>
                </>
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirmation && (
                <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl p-6 text-center">
                        <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </div>
<<<<<<< HEAD
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{t("listings.deleteModal.title")}</h3>
                        <p className="text-gray-500 mb-6">{t("listings.deleteModal.desc")}</p>
=======
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Listing?</h3>
                        <p className="text-gray-500 mb-6">Are you sure you want to delete this listing?</p>
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeleteConfirmation(null)}
                                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition-colors"
                            >
<<<<<<< HEAD
                                {t("listings.deleteModal.cancel")}
=======
                                Cancel
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="flex-1 py-2.5 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30"
                            >
<<<<<<< HEAD
                                {t("listings.deleteModal.confirm")}
=======
                                Delete
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
