"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/authService";
import {
    User,
    Building2,
    Landmark,
    FileCheck,
    Bell,
    Smartphone,
    Shield,
    HelpCircle,
    LogOut,
    ChevronRight,
    Camera,
    X,
    ArrowLeft,
    PenSquare,
    Save,
    Clock,
    AlertCircle,
    Upload,
    Trash2,
    ZoomIn,
    RotateCw
} from "lucide-react";

import toast from "react-hot-toast";
import Cropper from "react-easy-crop";
import getCroppedImg from "@/utils/cropImage";

export default function BuyerSettingsPage() {
    const router = useRouter();
    // State for different edit modes
    const [isProfileEditing, setIsProfileEditing] = useState(false);
    const [isBusinessEditing, setIsBusinessEditing] = useState(false);
    const [isBankEditing, setIsBankEditing] = useState(false);
    const [isKycEditing, setIsKycEditing] = useState(false);
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const [user, setUser] = useState<any>(null);
    const [formData, setFormData] = useState<any>({});

    // Crop State
    const [isCropModalOpen, setIsCropModalOpen] = useState(false);
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [rotation, setRotation] = useState(0);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
    const [isPhotoOptionsOpen, setIsPhotoOptionsOpen] = useState(false);

    useEffect(() => {
        const fetchUser = async () => {
            const userData = await authService.getCurrentUser();
            if (userData) {
                setUser(userData);
                setFormData(userData);
            } else {
                const stored = localStorage.getItem('user');
                if (stored) {
                    const parsed = JSON.parse(stored);
                    setUser(parsed);
                    setFormData(parsed);
                }
            }
        };
        fetchUser();
    }, []);

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setFormData((prev: any) => ({ ...prev, [name]: value }));
    };

    const handleLocationChange = (field: string, value: string) => {
        setFormData((prev: any) => ({
            ...prev,
            location: {
                ...prev.location,
                [field]: value
            }
        }));
    };

    const handleSave = async (section: string) => {
        try {
            await authService.updateProfile(formData);
            setUser({ ...formData }); // Update local user state immediately
            localStorage.setItem('user', JSON.stringify(formData));
            window.dispatchEvent(new CustomEvent('user-updated', { detail: formData }));

            if (section === 'profile') setIsProfileEditing(false);
            if (section === 'business') setIsBusinessEditing(false);
            if (section === 'bank') setIsBankEditing(false);
            if (section === 'kyc') setIsKycEditing(false);

            toast.success("Profile updated successfully!");
        } catch (error) {
            console.error("Failed to update profile", error);
            toast.error("Failed to update profile. Please try again.");
        }
    };

    const handleNestedChange = (section: string, field: string, value: string) => {
        setFormData((prev: any) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value
            }
        }));
    };

    // --- Image Upload & Cropping Logic ---

    const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
        setCroppedAreaPixels(croppedAreaPixels);
    }, []);

    const handleFileSelect = async (e: any) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.addEventListener("load", () => {
                setImageSrc(reader.result?.toString() || "");
                setIsCropModalOpen(true);
            });
            reader.readAsDataURL(file);
        }
        // Reset input value so same file can be selected again if needed
        e.target.value = null;
    };

    const handleSaveCrop = async () => {
        try {
            if (!imageSrc || !croppedAreaPixels) return;
            const toastId = toast.loading("Processing image...");

            const croppedImageBlob = await getCroppedImg(
                imageSrc,
                croppedAreaPixels,
                rotation
            );

            if (!croppedImageBlob) {
                toast.error("Failed to crop image", { id: toastId });
                return;
            }

            // Convert Blob to File
            const file = new File([croppedImageBlob], "profile_pic.jpg", { type: "image/jpeg" });
            const uploadFormData = new FormData();
            uploadFormData.append("profilePicture", file);

            toast.loading("Uploading...", { id: toastId });

            const response = await authService.uploadProfilePicture(uploadFormData);
            if (response && response.success) {
                // Update local state with new image URL
                const newProfilePic = response.user.profilePicture;
                setUser((prev: any) => ({ ...prev, profilePicture: newProfilePic }));
                setFormData((prev: any) => ({ ...prev, profilePicture: newProfilePic }));

                // Update Local Storage & Event
                const updatedUser = { ...user, profilePicture: newProfilePic };
                localStorage.setItem('user', JSON.stringify(updatedUser));
                window.dispatchEvent(new CustomEvent('user-updated', { detail: updatedUser }));

                toast.success("Profile picture updated!", { id: toastId });
                setIsCropModalOpen(false);
                // Reset crop state
                setImageSrc(null);
                setZoom(1);
                setRotation(0);
            } else {
                toast.error("Failed to upload image", { id: toastId });
            }
        } catch (error) {
            console.error(error);
            toast.error("Error cropping/uploading image");
        }
    };

    const handleCameraClick = (e: any) => {
        e.preventDefault();
        e.stopPropagation();
        // Trigger file input click
        document.getElementById('profile-upload')?.click();
    };


    const handleImageRemove = () => {
        setIsDeleteModalOpen(true);
    };

    const confirmDeleteImage = async () => {
        setIsDeleteModalOpen(false);
        const toastId = toast.loading("Removing profile picture...");
        try {
            const response = await authService.removeProfilePicture();
            if (response && response.success) {
                setUser((prev: any) => ({ ...prev, profilePicture: "" }));
                setFormData((prev: any) => ({ ...prev, profilePicture: "" }));
                // Update Local Storage & Event
                const updatedUser = { ...user, profilePicture: "" };
                localStorage.setItem('user', JSON.stringify(updatedUser));
                window.dispatchEvent(new CustomEvent('user-updated', { detail: updatedUser }));

                toast.success("Profile picture removed!", { id: toastId });
            } else {
                toast.error("Failed to remove image", { id: toastId });
            }
        } catch (error) {
            console.error(error);
            toast.error("Error removing image", { id: toastId });
        }
    };


    if (!user) return <div className="p-10 text-center">Loading Settings...</div>;

    return (
        <div className="max-w-4xl mx-auto pb-20 pt-2 px-4">
            <div className="sticky top-20 z-30 inline-block mb-1">
                {/* Mobile Back Button - Commented out as requested? Or restored? keeping structure */}
                {/* <button
                    onClick={() => router.back()}
                    className="md:hidden p-2 -ml-2 bg-gray-50/80 backdrop-blur-sm rounded-full text-gray-700 hover:text-black hover:bg-gray-200/50 transition-all mb-4"
                    aria-label="Go Back"
                >
                    <ArrowLeft className="w-6 h-6" />
                </button> */}
            </div>
            <h1 className="text-3xl font-black text-gray-900 mb-2 px-4">Account Settings</h1>
            <p className="text-gray-500 px-4 mb-8">Manage your profile, business details, and preferences.</p>

            <div className="space-y-8 px-4 pb-20">

                {/* 1. Profile Settings */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50 transition-all hover:shadow-2xl hover:shadow-gray-200/50">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-100/50 text-blue-600 rounded-2xl shrink-0">
                                <User className="w-6 h-6" />
                            </div>
                            <div className="flex items-center gap-3">
                                <h2 className="text-xl font-bold text-gray-900">Personal Profile</h2>
                                {!isProfileEditing && (
                                    <button
                                        onClick={() => setIsProfileEditing(true)}
                                        className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 hover:text-gray-900 transition-colors"
                                        title="Edit Profile"
                                    >
                                        <PenSquare className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                        {isProfileEditing && (
                            <div className="flex gap-2">
                                <button
                                    onClick={() => { setIsProfileEditing(false); setFormData(user); }}
                                    className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => handleSave('profile')}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 text-sm flex items-center gap-2"
                                >
                                    <Save className="w-4 h-4" /> Save
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        {/* Avatar */}
                        <div className="relative group mx-auto md:mx-0 shrink-0">
                            <div className="w-28 h-28 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center text-blue-800 font-black text-4xl border-[6px] border-white shadow-2xl overflow-hidden relative">
                                {formData.profilePicture ? (
                                    <img src={formData.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    formData.name?.charAt(0).toUpperCase()
                                )}
                            </div>

                            {isProfileEditing && (
                                <>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        id="profile-upload"
                                        className="hidden"
                                        onChange={handleFileSelect}
                                    />
                                    {formData.profilePicture ? (
                                        <div className="absolute -bottom-2 -right-4 flex flex-col gap-2 z-10">
                                            <button
                                                type="button"
                                                onClick={handleCameraClick}
                                                className="p-2 bg-blue-600 text-white rounded-full border-2 border-white hover:bg-blue-700 transition-colors shadow-lg pointer-events-auto"
                                                title="Change Photo"
                                            >
                                                <Camera className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={handleImageRemove}
                                                className="p-2 bg-red-100 text-red-600 rounded-full border-2 border-white hover:bg-red-200 transition-colors shadow-lg"
                                                title="Remove Photo"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => document.getElementById('profile-upload')?.click()}
                                            className="absolute bottom-1 right-1 p-2 bg-blue-600 text-white rounded-full border-2 border-white hover:bg-blue-700 transition-colors shadow-lg z-10"
                                            title="Upload Photo"
                                        >
                                            <Camera className="w-4 h-4" />
                                        </button>
                                    )}
                                </>
                            )}
                        </div>

                        {/* Fields */}
                        <div className="flex-1 w-full grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name || ''}
                                    onChange={handleChange}
                                    disabled={!isProfileEditing}
                                    className={`w-full p-4 rounded-xl border-2 font-bold text-gray-900 outline-none transition-all ${isProfileEditing
                                        ? "bg-white border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        : "bg-gray-50 border-transparent"
                                        }`}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Mobile Number</label>
                                <div className="relative">
                                    <input
                                        type="tel"
                                        value={formData.mobileNumber ? `+91 ${formData.mobileNumber}` : ''}
                                        disabled
                                        className="w-full p-4 rounded-xl border-2 border-transparent bg-gray-50 font-bold text-gray-500 cursor-not-allowed"
                                    />
                                    {formData.mobileNumber && (
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-md">Verified</span>
                                    )}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Email (Optional)</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Add email address"
                                    value={formData.email || ''}
                                    onChange={handleChange}
                                    disabled={!isProfileEditing}
                                    className={`w-full p-4 rounded-xl border-2 font-bold text-gray-900 outline-none transition-all ${isProfileEditing
                                        ? "bg-white border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        : "bg-gray-50 border-transparent"
                                        }`}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">State</label>
                                <input
                                    type="text"
                                    value={formData.location?.state || ''}
                                    onChange={(e) => handleLocationChange('state', e.target.value)}
                                    disabled={!isProfileEditing}
                                    className={`w-full p-4 rounded-xl border-2 font-bold text-gray-900 outline-none transition-all ${isProfileEditing
                                        ? "bg-white border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        : "bg-gray-50 border-transparent"
                                        }`}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">District</label>
                                <input
                                    type="text"
                                    value={formData.location?.district || ''}
                                    onChange={(e) => handleLocationChange('district', e.target.value)}
                                    disabled={!isProfileEditing}
                                    className={`w-full p-4 rounded-xl border-2 font-bold text-gray-900 outline-none transition-all ${isProfileEditing
                                        ? "bg-white border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        : "bg-gray-50 border-transparent"
                                        }`}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. Business Details */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50 transition-all hover:shadow-2xl hover:shadow-gray-200/50">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-indigo-100/50 text-indigo-600 rounded-2xl shrink-0">
                                <Building2 className="w-6 h-6" />
                            </div>
                            <div className="flex items-center gap-3">
                                <h2 className="text-xl font-bold text-gray-900">Business Details</h2>
                                {!isBusinessEditing && (
                                    <button
                                        onClick={() => setIsBusinessEditing(true)}
                                        className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 hover:text-gray-900 transition-colors"
                                        title="Edit Business Details"
                                    >
                                        <PenSquare className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                        {isBusinessEditing && (
                            <div className="flex gap-2">
                                <button
                                    onClick={() => { setIsBusinessEditing(false); setFormData(user); }}
                                    className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => handleSave('business')}
                                    className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 text-sm flex items-center gap-2"
                                >
                                    <Save className="w-4 h-4" /> Save
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="grid md:grid-cols-1 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Buyer Type / Company Name</label>
                            <select
                                name="companyName"
                                value={formData.companyName || ''}
                                onChange={handleChange}
                                disabled={!isBusinessEditing}
                                className={`w-full p-4 rounded-xl border-2 font-bold text-gray-900 outline-none transition-all ${isBusinessEditing
                                    ? "bg-white border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    : "bg-gray-50 border-transparent appearance-none"
                                    }`}
                            >
                                <option value="">Select Buyer Type</option>
                                <option value="Trader">Trader</option>
                                <option value="Wholesaler">Wholesaler</option>
                                <option value="Retailer">Retailer</option>
                                <option value="Processor">Processor</option>
                                <option value="Corporate">Corporate</option>
                            </select>
                        </div>
                    </div>
                </section>

                {/* 3. Bank & Payment Settings */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-purple-100/50 text-purple-600 rounded-2xl">
                                <Landmark className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">Bank & Payments</h2>
                                <p className="text-sm text-gray-500">Manage your financial details</p>
                            </div>
                        </div>
                        <span className="px-4 py-1.5 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full flex items-center justify-center gap-1.5 border border-yellow-200 w-fit">
                            <Clock className="w-3.5 h-3.5" /> Verification Pending
                        </span>
                    </div>

                    {!isBankEditing ? (
                        <div className="text-center py-8 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                            <p className="text-gray-500 font-medium mb-4">No bank account linked yet.</p>
                            <button
                                onClick={() => setIsBankEditing(true)}
                                className="px-6 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-colors shadow-lg"
                            >
                                Add Bank Details
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Account Holder Name</label>
                                <input
                                    type="text"
                                    placeholder="As per passbook"
                                    value={formData.bankDetails?.accountHolderName || ''}
                                    onChange={(e) => handleNestedChange('bankDetails', 'accountHolderName', e.target.value)}
                                    className="w-full p-4 rounded-xl border-2 border-blue-200 bg-white font-bold text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none"
                                />
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Account Number</label>
                                    <input
                                        type="text"
                                        placeholder="XXXX XXXX XXXX"
                                        value={formData.bankDetails?.accountNumber || ''}
                                        onChange={(e) => handleNestedChange('bankDetails', 'accountNumber', e.target.value)}
                                        className="w-full p-4 rounded-xl border-2 border-blue-200 bg-white font-bold text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">IFSC Code</label>
                                    <input
                                        type="text"
                                        placeholder="SBIN000XXXX"
                                        value={formData.bankDetails?.ifscCode || ''}
                                        onChange={(e) => handleNestedChange('bankDetails', 'ifscCode', e.target.value)}
                                        className="w-full p-4 rounded-xl border-2 border-blue-200 bg-white font-bold text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none uppercase"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    onClick={() => setIsBankEditing(false)}
                                    className="px-6 py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => handleSave('bank')}
                                    className="flex-1 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-colors shadow-lg"
                                >
                                    Save & Request Verification
                                </button>
                            </div>
                        </div>
                    )}
                </section>

                {/* 4. Notification Settings */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-orange-100/50 text-orange-600 rounded-2xl">
                            <Bell className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
                            <p className="text-sm text-gray-500">Customize how we contact you</p>
                        </div>
                    </div>

                    <div className="space-y-1 divide-y divide-gray-100">
                        {['New Bid Accepted', 'Order Status Updates', 'Payment Confirmations', 'New Matching Opportunities'].map((notify, i) => (
                            <div key={i} className="flex items-center justify-between py-4">
                                <span className="font-bold text-gray-700">{notify}</span>
                                <div className="w-12 h-6 rounded-full bg-blue-100 p-1 cursor-pointer">
                                    <div className="w-4 h-4 rounded-full bg-blue-600 shadow-md"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 5. Security & Login */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-red-100/50 text-red-600 rounded-2xl">
                            <Shield className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">Security</h2>
                            <p className="text-sm text-gray-500">Password & account safety</p>
                        </div>
                    </div>

                    <button className="w-full flex items-center justify-between p-5 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors text-left group mb-6">
                        <span className="font-bold text-gray-700">Change Password</span>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-transform group-hover:translate-x-1" />
                    </button>
                    <div className="mt-4">
                        <button className="text-sm font-bold text-red-600 hover:underline">Delete Account</button>
                    </div>
                </section>

                <button className="w-full py-4 bg-red-50 text-red-600 font-bold text-lg rounded-2xl border-2 border-red-100 hover:bg-red-100 transition-colors flex items-center justify-center gap-2 group">
                    <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    Log Out
                </button>
            </div>

            <p className="text-center text-xs text-gray-400 font-bold">Version 1.2.0 • SmartFasal</p>

            {/* Crop Modal */}
            {isCropModalOpen && imageSrc && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[600px] animate-in slide-in-from-bottom-5">
                        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-gray-900">Crop Profile Photo</h3>
                            <button onClick={() => setIsCropModalOpen(false)} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        <div className="relative flex-1 bg-black">
                            <Cropper
                                image={imageSrc}
                                crop={crop}
                                zoom={zoom}
                                rotation={rotation}
                                aspect={1} // Square aspect ratio for profile pics
                                onCropChange={setCrop}
                                onZoomChange={setZoom}
                                onRotationChange={setRotation}
                                onCropComplete={onCropComplete}
                                showGrid={false}
                                cropShape="round" // Circular crop for profile pictures
                            />
                        </div>

                        <div className="p-6 space-y-6 bg-white border-t">
                            <div className="space-y-4">
                                <div className="space-y-3">
                                    <div className="flex justify-between text-xs font-bold text-gray-500 uppercase">
                                        <span className="flex items-center gap-2"><ZoomIn className="w-3 h-3" /> Zoom</span>
                                        <span>{zoom.toFixed(1)}x</span>
                                    </div>
                                    <input
                                        type="range"
                                        value={zoom}
                                        min={1}
                                        max={3}
                                        step={0.1}
                                        aria-labelledby="Zoom"
                                        onChange={(e) => setZoom(Number(e.target.value))}
                                        className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-xs font-bold text-gray-500 uppercase">
                                        <span className="flex items-center gap-2"><RotateCw className="w-3 h-3" /> Rotate</span>
                                        <span>{rotation}°</span>
                                    </div>
                                    <input
                                        type="range"
                                        value={rotation}
                                        min={0}
                                        max={360}
                                        step={1}
                                        aria-labelledby="Rotation"
                                        onChange={(e) => setRotation(Number(e.target.value))}
                                        className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setIsCropModalOpen(false)}
                                    className="flex-1 py-3 text-gray-700 font-bold hover:bg-gray-100 rounded-xl transition-colors bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSaveCrop}
                                    className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg active:scale-95"
                                >
                                    Save Photo
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Request Delete Confirmation Modal */}
            {isDeleteModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl scale-100 animate-in zoom-in-95 duration-200 text-center">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                            <Trash2 className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-black text-gray-900 mb-2">Remove Profile Picture?</h3>
                        <p className="text-gray-500 mb-6 text-sm">Are you sure you want to remove your profile picture? This action cannot be undone.</p>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setIsDeleteModalOpen(false)}
                                className="flex-1 py-3 text-gray-700 font-bold hover:bg-gray-100 rounded-xl transition-colors bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDeleteImage}
                                className="flex-1 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 active:scale-95"
                            >
                                Yes, Remove
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
