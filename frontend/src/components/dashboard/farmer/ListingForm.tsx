"use client";

import { useState, useEffect } from "react";
import { X, Upload, Sprout, ArrowLeft } from "lucide-react";
import { listingService } from "@/services/listingService";
import { authService } from "@/services/authService";
import { mandiService } from "@/services/mandiService";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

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

interface ListingFormProps {
    listingToEdit?: Listing | null;
}

export default function ListingForm({ listingToEdit }: ListingFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [commodities, setCommodities] = useState<string[]>([]);

    // Image State
    // existingImages: URLs of images already saved on server
    // selectedImages: New File objects to uploading
    const [existingImages, setExistingImages] = useState<string[]>([]);
    const [selectedImages, setSelectedImages] = useState<File[]>([]);
    // Previews for new images only (to avoid re-renders) could be kept or derived.
    // Let's keep a derived approach for simplicity in render, but needed state for object URLs to revoke?
    // Actually, simple URL.createObjectURL is fine, but we should store them to avoid flicker or just mapping.
    const [newImagePreviews, setNewImagePreviews] = useState<string[]>([]);

    const [priceSuggestion, setPriceSuggestion] = useState<string | null>(null);

    const [searchQuery, setSearchQuery] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);
    const [showGradeDropdown, setShowGradeDropdown] = useState(false);
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);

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
        status: "available"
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
            variety: listingToEdit.variety,
            pricePerUnit: listingToEdit.pricePerUnit,
            unit: listingToEdit.unit,
            quantity: listingToEdit.quantity,
            description: listingToEdit.description || "",
            location: listingToEdit.location,
            qualityGrade: listingToEdit.qualityGrade,
            deliveryRadius: 0,
            status: listingToEdit.status || "available"
        });
        setSearchQuery(listingToEdit.commodity || "");
        setExistingImages(listingToEdit.images || []);
        setSelectedImages([]);
        setNewImagePreviews([]);
    };

    const fetchCommodities = async () => {
        try {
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
            locationStr = user.farmLocation;

            // Attempt to extract State/District from string (Best Effort)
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

            if (existingImages.length + selectedImages.length + files.length > 5) {
                alert("Maximum 5 images allowed");
                return;
            }

            setSelectedImages([...selectedImages, ...files]);
            const newPreviews = files.map(file => URL.createObjectURL(file));
            setNewImagePreviews([...newImagePreviews, ...newPreviews]);
        }
    };

    const removeImage = (index: number) => {
        // Determine if it's existing or new
        if (index < existingImages.length) {
            // It's an existing image
            const newExisting = [...existingImages];
            newExisting.splice(index, 1);
            setExistingImages(newExisting);
        } else {
            // It's a new image
            const newIndex = index - existingImages.length;

            const newSelected = [...selectedImages];
            newSelected.splice(newIndex, 1);
            setSelectedImages(newSelected);

            const newPreviews = [...newImagePreviews];
            newPreviews.splice(newIndex, 1);
            setNewImagePreviews(newPreviews);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            Object.keys(formData).forEach(key => {
                data.append(key, formData[key]);
            });

            // Append existing images (Backend expects 'images' field for retained URLs)
            existingImages.forEach(url => {
                data.append("images", url);
            });

            // Append new images (Backend expects 'images' field but as Files, handled by Multer)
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
                toast.success(listingToEdit ? "Listing updated successfully!" : "Listing created successfully!");
                router.push('/dashboard/listings');
            }
        } catch (err: any) {
            console.error(err);
            toast.error(err.message || "Failed to save listing");
            setLoading(false);
        }
    };

    // Derived display array for rendering
    const displayImages = [...existingImages, ...newImagePreviews];

    return (
        <div className="bg-white md:max-w-3xl mx-auto md:rounded-2xl md:shadow-sm md:border md:border-gray-100 min-h-screen md:min-h-0 pb-20 md:pb-0">
            {/* Mobile Header (Hidden on Desktop usually, but good for context) */}
            <div className="p-4 border-b border-gray-100 flex items-center gap-4 sticky top-0 bg-white z-10 md:hidden">
                <button onClick={() => router.back()} className="p-2 -ml-2 text-gray-600">
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <h1 className="text-xl font-bold text-gray-900">
                    {listingToEdit ? 'Edit Listing' : 'Add New Listing'}
                </h1>
            </div>

            {/* Desktop Header */}
            <div className="hidden md:flex p-6 border-b border-gray-100 justify-between items-center bg-gray-50 rounded-t-2xl">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <Sprout className="w-5 h-5" />
                    </div>
                    {listingToEdit ? 'Edit Listing' : 'Add New Listing'}
                </h2>
            </div>

            <div className="p-4 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Images */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Upload Photos (Max 5)</label>
                        <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center bg-gray-50 hover:bg-green-50/50 hover:border-green-200 transition-all cursor-pointer group relative overflow-hidden">
                            <input
                                type="file"
                                multiple
                                accept="image/*"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                onChange={handleImageChange}
                            />
                            <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Upload className="w-8 h-8 text-green-600" />
                            </div>
                            <p className="text-base font-bold text-gray-700">Click to upload photos</p>
                            <p className="text-sm text-gray-500">Supports JPG, PNG</p>
                        </div>

                        {/* Previews */}
                        {displayImages.length > 0 && (
                            <div className="grid grid-cols-4 md:grid-cols-5 gap-3 mt-4">
                                {displayImages.map((src, i) => (
                                    <div key={i} className="relative aspect-square group">
                                        <img src={src} className="w-full h-full object-cover rounded-xl border border-gray-200 shadow-sm" />
                                        <button
                                            type="button"
                                            onClick={() => removeImage(i)}
                                            className="absolute top-1 right-1 bg-white text-red-500 rounded-full w-6 h-6 flex items-center justify-center shadow-sm hover:bg-gray-100 transition-colors z-10 border border-gray-100"
                                        >
                                            <X className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2 relative">
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">Select Crop</label>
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
                                    className="w-full px-4 py-3.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 text-gray-900 bg-white"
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
                                                    className="px-4 py-3.5 hover:bg-green-50 cursor-pointer text-gray-700 font-medium border-b border-gray-50 last:border-0"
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
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">Variety <span className="text-xs font-normal text-gray-500">(Optional)</span></label>
                            <input
                                type="text"
                                placeholder="e.g. Desi, Hybrid"
                                value={formData.variety}
                                onChange={e => setFormData({ ...formData, variety: e.target.value })}
                                className="w-full px-4 py-3.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">Quality Grade</label>
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() => setShowGradeDropdown(!showGradeDropdown)}
                                    className="w-full px-4 py-3.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 bg-white flex items-center justify-between text-left"
                                >
                                    <span className={formData.qualityGrade ? "text-gray-900" : "text-gray-400"}>
                                        {formData.qualityGrade ?
                                            (formData.qualityGrade === 'A' ? 'Grade A (Best)' :
                                                formData.qualityGrade === 'B' ? 'Grade B (Good)' : 'Grade C (Fair)')
                                            : 'Select Grade'}
                                    </span>
                                    <svg className={`w-5 h-5 text-gray-400 transition-transform ${showGradeDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </button>

                                {showGradeDropdown && (
                                    <>
                                        <div className="fixed inset-0 z-30" onClick={() => setShowGradeDropdown(false)}></div>
                                        <div className="absolute z-40 w-full mt-1 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                                            {[
                                                { val: 'A', label: 'Grade A (Best)' },
                                                { val: 'B', label: 'Grade B (Good)' },
                                                { val: 'C', label: 'Grade C (Fair)' }
                                            ].map((opt) => (
                                                <div
                                                    key={opt.val}
                                                    onClick={() => {
                                                        setFormData({ ...formData, qualityGrade: opt.val });
                                                        setShowGradeDropdown(false);
                                                    }}
                                                    className={`px-4 py-3 hover:bg-green-50 cursor-pointer border-b border-gray-50 last:border-0 ${formData.qualityGrade === opt.val ? 'bg-green-50 text-green-700 font-medium' : 'text-gray-700'}`}
                                                >
                                                    {opt.label}
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">
                                Price (₹) <span className="text-[10px] font-normal text-gray-500">/{formData.unit}</span>
                            </label>
                            <input
                                type="number"
                                required
                                placeholder="0.00"
                                value={formData.pricePerUnit}
                                onChange={e => setFormData({ ...formData, pricePerUnit: e.target.value })}
                                className="w-full px-4 py-3.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
                            />
                            {priceSuggestion && (
                                <p className="text-xs text-green-600 mt-1.5 font-medium flex items-center gap-1">
                                    <span className="inline-block w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                                    {priceSuggestion}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">Quantity</label>
                            <div className="flex gap-2">
                                <input
                                    type="number"
                                    required
                                    value={formData.quantity}
                                    onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                                    className="w-full px-4 py-3.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
                                />
                                <select
                                    value={formData.unit}
                                    onChange={e => setFormData({ ...formData, unit: e.target.value })}
                                    className="px-3 py-3.5 border border-gray-200 rounded-xl bg-gray-50 text-sm font-medium outline-none focus:ring-2 focus:ring-green-500"
                                >
                                    <option value="quintal">Qtl</option>
                                    <option value="kg">Kg</option>
                                    <option value="ton">Ton</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">Delivery Radius <span className="text-xs font-normal text-gray-500">(0 = Pickup Only)</span></label>
                            <div className="relative">
                                <input
                                    type="number"
                                    min="0"
                                    value={formData.deliveryRadius}
                                    onChange={e => setFormData({ ...formData, deliveryRadius: e.target.value })}
                                    className="w-full px-4 py-3.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">km</span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">Status</label>
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                                    className="w-full px-4 py-3.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 bg-white flex items-center justify-between text-left"
                                >
                                    <span className="text-gray-900 capitalize">
                                        {formData.status}
                                    </span>
                                    <svg className={`w-5 h-5 text-gray-400 transition-transform ${showStatusDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </button>

                                {showStatusDropdown && (
                                    <>
                                        <div className="fixed inset-0 z-30" onClick={() => setShowStatusDropdown(false)}></div>
                                        <div className="absolute z-40 w-full mt-1 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                                            {['available', 'matched', 'sold'].map((status) => (
                                                <div
                                                    key={status}
                                                    onClick={() => {
                                                        setFormData({ ...formData, status: status });
                                                        setShowStatusDropdown(false);
                                                    }}
                                                    className={`px-4 py-3 hover:bg-green-50 cursor-pointer border-b border-gray-50 last:border-0 capitalize ${formData.status === status ? 'bg-green-50 text-green-700 font-medium' : 'text-gray-700'}`}
                                                >
                                                    {status}
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">Location <span className="text-xs font-normal text-gray-500">(Auto-detected)</span></label>
                            <input
                                type="text"
                                required
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                placeholder="e.g. Rampur, Indore, MP"
                                className="w-full px-4 py-3.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 bg-white"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">Description (Optional)</label>
                            <textarea
                                rows={3}
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                className="w-full px-4 py-3.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 resize-none"
                                placeholder="Add details about quality, harvest date etc."
                            ></textarea>
                        </div>
                    </div>

                    <div className="pt-4">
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
    );
}
