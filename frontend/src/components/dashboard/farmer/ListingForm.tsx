"use client";

import { useState, useEffect } from "react";
import { Upload, X } from "lucide-react";
import { listingService } from "@/services/listingService";
import { authService } from "@/services/authService";
import { mandiService } from "@/services/mandiService";
import axios from "axios";
import { useRouter } from "next/navigation";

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
    deliveryRadius?: number;
    harvestDate?: string;
    shelfLife?: number;
}

interface ListingFormProps {
    listingToEdit?: Listing | null;
    onSuccess?: () => void;
    onCancel?: () => void;
}

export default function ListingForm({ listingToEdit, onSuccess, onCancel }: ListingFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [commodities, setCommodities] = useState<string[]>([]);
    const [existingImages, setExistingImages] = useState<string[]>([]);
    const [selectedImages, setSelectedImages] = useState<File[]>([]);
    const [priceSuggestion, setPriceSuggestion] = useState<string | null>(null);

    // Dropdown State
    const [searchQuery, setSearchQuery] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);

    const [formData, setFormData] = useState<any>({
        commodity: "",
        variety: "",
        pricePerUnit: "",
        unit: "quintal",
        quantity: "",
        description: "",
        location: "",
        qualityGrade: "A",
        deliveryRadius: 0,
        harvestDate: "",
        shelfLife: ""
    });

    // Location Details State
    const [userLocDetails, setUserLocDetails] = useState<{ state?: string; district?: string }>({});

    useEffect(() => {
        fetchCommodities();

        if (listingToEdit) {
            populateEditData();
        } else {
            fetchUserLocation();
        }
    }, [listingToEdit]);

    const populateEditData = () => {
        if (!listingToEdit) return;
        setFormData({
            commodity: listingToEdit.commodity || "",
            variety: listingToEdit.variety || "",
            pricePerUnit: listingToEdit.pricePerUnit,
            unit: listingToEdit.unit,
            quantity: listingToEdit.quantity,
            description: listingToEdit.description || "",
            location: listingToEdit.location,
            qualityGrade: listingToEdit.qualityGrade || "A",
            deliveryRadius: listingToEdit.deliveryRadius || 0,
            harvestDate: listingToEdit.harvestDate ? new Date(listingToEdit.harvestDate).toISOString().split('T')[0] : "",
            shelfLife: listingToEdit.shelfLife || ""
        });
        setSearchQuery(listingToEdit.commodity || "");
        setExistingImages(listingToEdit.images || []);
    };

    const fetchCommodities = async () => {
        try {
            const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/mandi/commodities`);
            if (response.data.success) {
                setCommodities(response.data.data);
            }
        } catch (err) {
            console.error("Failed to load commodities", err);
        }
    };

    const updateLocationFromUser = (user: any) => {
        // ... (Keep existing implementation)
        let locationStr = "";
        let state = "";
        let district = "";

        if (user?.location && (user.location.state || user.location.district)) {
            const parts = [
                user.location.village,
                user.location.taluka,
                user.location.district,
                user.location.state
            ].filter(part => typeof part === 'string' && part.trim() !== "");
            locationStr = parts.join(", ");
            state = user.location.state;
            district = user.location.district;
        }
        else if (user?.farmLocation) {
            locationStr = user.farmLocation;
            const parts = locationStr.split(',').map(s => s.trim());
            if (parts.length > 0) {
                if (parts.length >= 2) {
                    state = parts[parts.length - 1];
                    district = parts[parts.length - 2];
                } else {
                    district = parts[0];
                }
            }
        }

        if (locationStr) {
            setFormData((prev: any) => {
                if (!prev.location) {
                    return { ...prev, location: locationStr };
                }
                return prev;
            });
            setUserLocDetails({ state, district });
        }
    };

    const fetchUserLocation = async () => {
        try {
            const storedUserStr = localStorage.getItem('user');
            if (storedUserStr) {
                updateLocationFromUser(JSON.parse(storedUserStr));
            }
            const user = await authService.getCurrentUser();
            if (user) {
                updateLocationFromUser(user);
            }
        } catch (error) {
            console.error("Failed to fetch user location", error);
        }
    };

    const handleCommoditySelect = async (commodityName: string) => {
        setFormData((prev: any) => ({ ...prev, commodity: commodityName }));

        if (!commodityName) return;

        let state = userLocDetails.state;
        let district = userLocDetails.district;

        if (!state) {
            const user = JSON.parse(localStorage.getItem('user') || '{}');
            state = user.location?.state;
            district = user.location?.district;
        }

        try {
            setPriceSuggestion("Fetching market rates...");
            let attempts = [
                { state: state || 'All', district: district || 'All' },
                { state: state || 'All', district: 'All' },
                { state: 'All', district: 'All' }
            ];
            attempts = attempts.filter((v, i, a) => a.findIndex(t => (t.state === v.state && t.district === v.district)) === i);

            let foundRecord = null;
            for (const loc of attempts) {
                const response = await mandiService.getPrices(1, 0, {
                    state: loc.state,
                    district: loc.district,
                    commodity: commodityName,
                    limit: '1'
                } as any);

                if (response.success && response.records.length > 0) {
                    foundRecord = response.records[0];
                    break;
                }
            }

            if (foundRecord) {
                const price = foundRecord.modal_price;
                setFormData((prev: any) => ({ ...prev, pricePerUnit: price }));
                setPriceSuggestion(`Recommended: ₹${price} (${foundRecord.market}, ${foundRecord.state})`);
            } else {
                setPriceSuggestion("No recent market data found for this crop.");
            }
        } catch (err) {
            console.error("Auto-price fetch failed", err);
            setPriceSuggestion(null);
        }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const files = Array.from(e.target.files);
            if (files.length + selectedImages.length + existingImages.length > 5) {
                alert("Maximum 5 images allowed");
                return;
            }
            setSelectedImages([...selectedImages, ...files]);
        }
    };

    const removeExistingImage = (index: number) => {
        const newImages = [...existingImages];
        newImages.splice(index, 1);
        setExistingImages(newImages);
    };

    const removeSelectedImage = (index: number) => {
        const newFiles = [...selectedImages];
        newFiles.splice(index, 1);
        setSelectedImages(newFiles);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            Object.keys(formData).forEach(key => {
                data.append(key, formData[key]);
            });

            // Append existing images (strings)
            existingImages.forEach(img => {
                data.append("images", img);
            });

            // Append new images (files)
            selectedImages.forEach(file => {
                data.append("images", file);
            });

            let response;
            if (listingToEdit) {
                response = await listingService.updateListing(listingToEdit._id, data);
            } else {
                response = await listingService.createListing(data);
            }

            if (response.success) {
                if (onSuccess) {
                    onSuccess();
                } else {
                    router.push('/dashboard/listings');
                }
            }
        } catch (err: any) {
            console.error(err);
            alert(err.message || "Failed to save listing");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {listingToEdit ? 'Edit Listing' : 'Add New Listing'}
            </h2>

            {/* Images */}
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Upload Photos (Max 5)</label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group relative overflow-hidden">
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        onChange={handleImageChange}
                    />
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                        <Upload className="w-6 h-6 text-green-600" />
                    </div>
                    <p className="text-sm font-bold text-gray-600">Click to upload photos</p>
                    <p className="text-xs text-gray-400">Supports JPG, PNG</p>
                </div>

                {/* Previews */}
                {(existingImages.length > 0 || selectedImages.length > 0) && (
                    <div className="flex gap-2 mt-3 overflow-x-auto pb-2 scrollbar-hide">
                        {/* Existing Images */}
                        {existingImages.map((src, i) => (
                            <div key={`existing-${i}`} className="relative w-20 h-20 flex-shrink-0 group">
                                <img src={src} className="w-full h-full object-cover rounded-lg border border-gray-200 shadow-sm" />
                                <button
                                    type="button"
                                    onClick={() => removeExistingImage(i)}
                                    className="absolute top-1 right-1 bg-white text-red-500 rounded-full w-5 h-5 flex items-center justify-center shadow-sm hover:bg-gray-100 transition-colors z-10"
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </div>
                        ))}

                        {/* New Images */}
                        {selectedImages.map((file, i) => (
                            <div key={`new-${i}`} className="relative w-20 h-20 flex-shrink-0 group">
                                <img src={URL.createObjectURL(file)} className="w-full h-full object-cover rounded-lg border border-gray-200 shadow-sm" />
                                <button
                                    type="button"
                                    onClick={() => removeSelectedImage(i)}
                                    className="absolute top-1 right-1 bg-white text-red-500 rounded-full w-5 h-5 flex items-center justify-center shadow-sm hover:bg-gray-100 transition-colors z-10"
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2 relative">
                    <label className="block text-sm font-bold text-gray-700 mb-1">Select Crop</label>
                    <div className="relative">
                        <input
                            type="text"
                            required
                            placeholder="Search crop..."
                            value={formData.commodity}
                            onChange={(e) => {
                                const val = e.target.value;
                                setFormData({ ...formData, commodity: val });
                                setSearchQuery(val);
                                setShowDropdown(true);
                            }}
                            onFocus={() => setShowDropdown(true)}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
                        />
                        {showDropdown && searchQuery && (
                            <div className="absolute z-50 w-full mt-1 bg-white border border-gray-100 rounded-xl shadow-xl max-h-60 overflow-y-auto">
                                {commodities
                                    .filter(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
                                    .map((c, i) => (
                                        <div
                                            key={i}
                                            onClick={() => {
                                                setFormData({ ...formData, commodity: c });
                                                setSearchQuery(c);
                                                handleCommoditySelect(c);
                                                setShowDropdown(false);
                                            }}
                                            className="px-4 py-3 hover:bg-green-50 cursor-pointer text-gray-700 font-medium border-b border-gray-50 last:border-0"
                                        >
                                            {c}
                                        </div>
                                    ))}
                                {commodities.filter(c => c.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                                    <div className="px-4 py-3 text-gray-500 text-sm">No crops found</div>
                                )}
                            </div>
                        )}
                    </div>
                    {showDropdown && (
                        <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)}></div>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">
                        Price (₹) <span className="text-[10px] font-normal text-gray-500">/{formData.unit}</span>
                    </label>
                    <input
                        type="number"
                        required
                        placeholder="0.00"
                        value={formData.pricePerUnit}
                        onChange={e => setFormData({ ...formData, pricePerUnit: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
                    />
                    {priceSuggestion && (
                        <p className="text-[10px] text-green-600 mt-1 font-medium animate-pulse">
                            {priceSuggestion}
                        </p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Quantity</label>
                    <div className="flex gap-2">
                        <input
                            type="number"
                            required
                            value={formData.quantity}
                            onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
                        />
                        <select
                            value={formData.unit}
                            onChange={e => setFormData({ ...formData, unit: e.target.value })}
                            className="px-2 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm font-medium"
                        >
                            <option value="quintal">Qtl</option>
                            <option value="kg">Kg</option>
                            <option value="ton">Ton</option>
                        </select>
                    </div>
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-gray-700 mb-1">Location <span className="text-xs font-normal text-gray-500">(Auto-detected)</span></label>
                    <input
                        type="text"
                        required
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="e.g. Rampur, Indore, MP"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-gray-700 mb-1">Description (Optional)</label>
                    <textarea
                        rows={2}
                        value={formData.description}
                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 resize-none"
                        placeholder="Add details about quality, harvest date etc."
                    ></textarea>
                </div>

                {/* Additional Details Grid */}
                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-gray-100 pt-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Variety</label>
                        <input
                            type="text"
                            value={formData.variety}
                            onChange={e => setFormData({ ...formData, variety: e.target.value })}
                            placeholder="e.g. Sharbati, Basmati"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Quality Grade</label>
                        <select
                            value={formData.qualityGrade}
                            onChange={e => setFormData({ ...formData, qualityGrade: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 bg-white"
                        >
                            <option value="A">Grade A (Premium)</option>
                            <option value="B">Grade B (Standard)</option>
                            <option value="C">Grade C (Fair)</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Delivery Radius (km)</label>
                        <input
                            type="number"
                            value={formData.deliveryRadius}
                            onChange={e => setFormData({ ...formData, deliveryRadius: e.target.value })}
                            placeholder="0 for Pickup Only"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Harvest Date</label>
                        <input
                            type="date"
                            value={formData.harvestDate}
                            onChange={e => setFormData({ ...formData, harvestDate: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Shelf Life (Days)</label>
                        <input
                            type="number"
                            value={formData.shelfLife}
                            onChange={e => setFormData({ ...formData, shelfLife: e.target.value })}
                            placeholder="e.g. 15"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>
                </div>
            </div>

            <div className="pt-2 flex gap-3">
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex-1 py-4 bg-gray-100 text-gray-700 font-bold text-lg rounded-xl hover:bg-gray-200 transition-colors"
                    >
                        Cancel
                    </button>
                )}
                <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-4 bg-[#00b207] text-white font-bold text-lg rounded-xl shadow-lg shadow-green-500/30 hover:bg-[#009906] active:scale-[0.98] transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            {listingToEdit ? 'Save Changes' : 'Creating...'}
                        </>
                    ) : (
                        listingToEdit ? 'Save Changes' : 'Create Listing'
                    )}
                </button>
            </div>
        </form>
    );
}
