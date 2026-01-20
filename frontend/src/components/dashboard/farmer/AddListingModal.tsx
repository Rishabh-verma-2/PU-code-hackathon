"use client";

import { useState, useEffect } from "react";
import { X, Upload, Sprout } from "lucide-react";
import { listingService } from "@/services/listingService";
import { authService } from "@/services/authService";
import { mandiService } from "@/services/mandiService";
import axios from "axios";
import { useRouter } from "next/navigation";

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

interface AddListingModalProps {
    onClose: () => void;
    onSuccess?: () => void;
    listingToEdit?: Listing | null;
}

export default function AddListingModal({ onClose, onSuccess, listingToEdit }: AddListingModalProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [commodities, setCommodities] = useState<string[]>([]); // Array of strings
    const [previewImages, setPreviewImages] = useState<string[]>([]);
    const [selectedImages, setSelectedImages] = useState<File[]>([]);
    const [priceSuggestion, setPriceSuggestion] = useState<string | null>(null);

    // Dropdown State
    const [searchQuery, setSearchQuery] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);

    const [formData, setFormData] = useState<any>({
        commodity: "", // Changed from commodityId
        variety: "",
        pricePerUnit: "",
        unit: "quintal",
        quantity: "",
        description: "",
        location: "",
        qualityGrade: "A",
        deliveryRadius: 0
    });

    // Location Details State
    const [userLocDetails, setUserLocDetails] = useState<{ state?: string; district?: string }>({});

    useEffect(() => {
        document.body.style.overflow = "hidden";
        fetchCommodities();

        if (listingToEdit) {
            populateEditData();
        } else {
            fetchUserLocation();
        }

        return () => {
            document.body.style.overflow = "unset";
        };
    }, [listingToEdit]);

    const populateEditData = () => {
        if (!listingToEdit) return;
        setFormData({
            commodity: listingToEdit.commodity || "",
            variety: listingToEdit.variety,
            pricePerUnit: listingToEdit.pricePerUnit,
            unit: listingToEdit.unit,
            quantity: listingToEdit.quantity,
            description: listingToEdit.description || "",
            location: listingToEdit.location,
            qualityGrade: listingToEdit.qualityGrade,
            deliveryRadius: 0
        });
        setSearchQuery(listingToEdit.commodity || ""); // Pre-fill search
        setPreviewImages(listingToEdit.images || []);
    };

    const fetchCommodities = async () => {
        try {
            // New Endpoint
            const response = await axios.get("http://localhost:5000/api/mandi/commodities");
            if (response.data.success) {
                setCommodities(response.data.data);
            }
        } catch (err) {
            console.error("Failed to load commodities", err);
        }
    };

    const updateLocationFromUser = (user: any) => {
        let locationStr = "";
        let state = "";
        let district = "";

        // 1. Try structured location (Priority)
        if (user?.location && (user.location.state || user.location.district)) {
            console.log("Found structured location:", user.location);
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
        // 2. Fallback to farmLocation (String)
        else if (user?.farmLocation) {
            console.log("Found farmLocation:", user.farmLocation);
            locationStr = user.farmLocation;

            // Attempt to extract State/District from string (Best Effort)
            // Assumes format like "Village, District, State"
            const parts = locationStr.split(',').map(s => s.trim());
            if (parts.length > 0) {
                // Heuristic: Last part might be state, 2nd to last might be district
                if (parts.length >= 2) {
                    state = parts[parts.length - 1]; // e.g. "MP"
                    district = parts[parts.length - 2]; // e.g. "Indore"
                } else {
                    district = parts[0]; // If only one part, assume it's a place/district
                }
            }
        }

        if (locationStr) {
            setFormData((prev: any) => {
                // Only update if current is empty or matches old auto-value
                // But user wants it FORCE filled, so we'll fill it if empty.
                if (!prev.location) {
                    return { ...prev, location: locationStr };
                }
                return prev;
            });

            // Allow override if we found a better match? 
            // Actually, let's just force update if we found something and the field is currently empty.
            // But wait, what if the user just edited it? 
            // If the user manually edited it, we shouldn't overwrite it unless it was empty.
            // The logic above `if (!prev.location)` handles that. 
            // But to be safe and responsive to the user "fetch... so user had not to fill it", 
            // I will forcefully set it if it's currently empty.

            setUserLocDetails({
                state: state,
                district: district
            });
        }
    };

    const fetchUserLocation = async () => {
        try {
            // 1. Try Local Storage first
            const storedUserStr = localStorage.getItem('user');
            if (storedUserStr) {
                const storedUser = JSON.parse(storedUserStr);
                updateLocationFromUser(storedUser);
            }

            // 2. Fetch fresh from API
            const user = await authService.getCurrentUser();
            if (user) {
                updateLocationFromUser(user);
            }
        } catch (error) {
            console.error("Failed to fetch user location", error);
        }
    };

    // Auto-Price Logic (Updated for String)
    const handleCommoditySelect = async (commodityName: string) => {
        setFormData((prev: any) => ({ ...prev, commodity: commodityName }));

        if (!commodityName) return;

        // Use state or fallback to localStorage
        let state = userLocDetails.state;
        let district = userLocDetails.district;

        if (!state) {
            const user = JSON.parse(localStorage.getItem('user') || '{}');
            state = user.location?.state;
            district = user.location?.district;
        }

        try {
            setPriceSuggestion("Fetching market rates...");

            // Strategy: Try Exact (District) -> Then State -> Then All India
            let attempts = [
                { state: state || 'All', district: district || 'All' }, // Exact
                { state: state || 'All', district: 'All' },             // State level
                { state: 'All', district: 'All' }                       // National
            ];

            // Remove duplicates (e.g. if district is already 'All')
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
                    break; // Found it!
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

            if (files.length + selectedImages.length > 5) {
                alert("Maximum 5 images allowed");
                return;
            }

            setSelectedImages([...selectedImages, ...files]);
            const newPreviews = files.map(file => URL.createObjectURL(file));
            setPreviewImages([...previewImages, ...newPreviews]);
        }
    };

    const removeImage = (index: number) => {
        const newFiles = [...selectedImages];
        newFiles.splice(index, 1);
        setSelectedImages(newFiles);

        const newPreviews = [...previewImages];
        newPreviews.splice(index, 1);
        setPreviewImages(newPreviews);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            Object.keys(formData).forEach(key => {
                data.append(key, formData[key]);
            });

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
                    // Redirect if no success handler (e.g. from bottom bar)
                    router.push('/dashboard/listings');
                }
                onClose();
            }
        } catch (err: any) {
            console.error(err);
            alert(err.message || "Failed to save listing");
        } finally {
            setLoading(false);
        }
    };

    return (
<<<<<<< HEAD
        <div className="fixed inset-0 bg-black/50 z-100 flex items-end md:items-center justify-center p-0 md:p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full md:max-w-lg md:rounded-2xl rounded-t-2xl shadow-2xl flex flex-col max-h-[90vh]">
=======
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-end md:items-center justify-center p-0 md:p-4 animate-in fade-in duration-200 backdrop-blur-sm">
            <div className="bg-white w-full md:max-w-xl md:rounded-2xl rounded-t-2xl shadow-2xl flex flex-col max-h-[90vh] md:max-h-[85vh]">
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
                {/* Header */}
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-2xl sticky top-0 z-10">
                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                            <Sprout className="w-5 h-5" />
                        </div>
                        {listingToEdit ? 'Edit Listing' : 'Add New Listing'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 bg-white rounded-full text-gray-400 hover:text-gray-900 shadow-sm border border-gray-100 hover:bg-gray-100 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto">
                    <form onSubmit={handleSubmit} className="space-y-6">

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
                            {previewImages.length > 0 && (
                                <div className="flex gap-2 mt-3 overflow-x-auto pb-2 scrollbar-hide">
                                    {previewImages.map((src, i) => (
                                        <div key={i} className="relative w-20 h-20 flex-shrink-0 group">
                                            <img src={src} className="w-full h-full object-cover rounded-lg border border-gray-200 shadow-sm" />
                                            <button
                                                type="button"
                                                onClick={() => removeImage(i)}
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
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-[#00b207] text-white font-bold text-lg rounded-xl shadow-lg shadow-green-500/30 hover:bg-[#009906] active:scale-[0.98] transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        {listingToEdit ? 'Save Changes' : 'Creating Listing...'}
                                    </>
                                ) : (
                                    listingToEdit ? 'Save Changes' : 'Create Listing'
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
