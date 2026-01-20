"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/authService";
import {
    User,
    Sprout,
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
    Trash2
} from "lucide-react";

import toast from "react-hot-toast";
<<<<<<< HEAD
import { useLanguage } from "@/context/LanguageContext";
=======
import Cropper from "react-easy-crop";
import getCroppedImg from "@/utils/cropImage";

>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4

export default function SettingsPage() {
    const router = useRouter();
    const { t } = useLanguage();
    // State for different edit modes
    const [isProfileEditing, setIsProfileEditing] = useState(false);
    const [isFarmEditing, setIsFarmEditing] = useState(false);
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

    const handleSave = async (section: string) => {
        try {
            // In a real app, you'd send only the changed fields or the whole formData
            // For simplicity, we're sending the whole formData here.
            await authService.updateProfile(formData);
            setUser({ ...formData }); // Update local user state immediately
            if (section === 'profile') setIsProfileEditing(false);
            if (section === 'farm') setIsFarmEditing(false);
            if (section === 'bank') setIsBankEditing(false);
            if (section === 'kyc') setIsKycEditing(false);

            toast.success("Profile updated successfully!");
        } catch (error) {
            console.error("Failed to update profile", error);
            toast.error("Failed to update profile. Please try again.");
        }
    };

    const onCropComplete = (croppedArea: any, croppedAreaPixels: any) => {
        setCroppedAreaPixels(croppedAreaPixels);
    };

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
            const formData = new FormData();
            formData.append("profilePicture", file);

            toast.loading("Uploading...", { id: toastId });

            const response = await authService.uploadProfilePicture(formData);
            if (response && response.success) {
                setUser((prev: any) => ({ ...prev, profilePicture: response.user.profilePicture }));
                setFormData((prev: any) => ({ ...prev, profilePicture: response.user.profilePicture }));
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
        if (formData.profilePicture) {
            setIsPhotoOptionsOpen(true);
        } else {
            document.getElementById('profile-upload')?.click();
        }
    };

    const handleEditCurrentPhoto = () => {
        setImageSrc(formData.profilePicture);
        setIsPhotoOptionsOpen(false);
        setIsCropModalOpen(true);
    };

    const handleUploadNewPhoto = () => {
        setIsPhotoOptionsOpen(false);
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
                toast.success("Profile picture removed!", { id: toastId });
            } else {
                toast.error("Failed to remove image", { id: toastId });
            }
        } catch (error) {
            console.error(error);
            toast.error("Error removing image", { id: toastId });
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

    if (!user) return <div className="p-10 text-center">Loading Settings...</div>;

    return (
        <div className="max-w-4xl mx-auto pb-20 pt-2 px-4">
            {/* <div className="sticky top-20 z-30 inline-block mb-1">
                <button
                    onClick={() => router.back()}
                    className="p-2 -ml-2 bg-gray-50/80 backdrop-blur-sm rounded-full text-gray-700 hover:text-black hover:bg-gray-200/50 transition-all"
                    aria-label="Go Back"
                >
                    <ArrowLeft className="w-6 h-6" />
                </button>
            </div> */}
            <h1 className="text-3xl font-black text-gray-900 mb-2 px-4">{t("settings.title")}</h1>
            <p className="text-gray-500 px-4 mb-8">{t("settings.subtitle")}</p>

            <div className="space-y-8 px-4 pb-20">

                {/* 1. Profile Settings */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50 transition-all hover:shadow-2xl hover:shadow-gray-200/50">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-100/50 text-blue-600 rounded-2xl shrink-0">
                                <User className="w-6 h-6" />
                            </div>
                            <div className="flex items-center gap-3">
                                <h2 className="text-xl font-bold text-gray-900">{t("settings.profile.title")}</h2>
                                {!isProfileEditing && (
                                    <button
                                        onClick={() => setIsProfileEditing(true)}
                                        className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 hover:text-gray-900 transition-colors"
                                        title={t("settings.profile.edit")}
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
                                    {t("settings.profile.cancel")}
                                </button>
                                <button
                                    onClick={() => handleSave('profile')}
                                    className="px-4 py-2 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-600/20 text-sm flex items-center gap-2"
                                >
                                    <Save className="w-4 h-4" /> {t("settings.profile.save")}
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        {/* Avatar */}
                        <div className="relative group mx-auto md:mx-0 shrink-0">
                            <div className="w-28 h-28 bg-linear-to-br from-green-100 to-emerald-200 rounded-full flex items-center justify-center text-green-800 font-black text-4xl border-[6px] border-white shadow-2xl overflow-hidden">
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
<<<<<<< HEAD
                                                onClick={() => document.getElementById('profile-upload')?.click()}
                                                className="p-2 bg-blue-600 text-white rounded-full border-2 border-white hover:bg-blue-700 transition-colors shadow-lg"
                                                title={t("settings.profile.changePhoto")}
=======
                                                type="button"
                                                onClick={handleCameraClick}
                                                className="p-2 bg-blue-600 text-white rounded-full border-2 border-white hover:bg-blue-700 transition-colors shadow-lg pointer-events-auto"
                                                title="Change Photo"
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
                                            >
                                                <Camera className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={handleImageRemove}
                                                className="p-2 bg-red-100 text-red-600 rounded-full border-2 border-white hover:bg-red-200 transition-colors shadow-lg"
                                                title={t("settings.profile.removePhoto")}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => document.getElementById('profile-upload')?.click()}
                                            className="absolute bottom-1 right-1 p-2 bg-blue-600 text-white rounded-full border-2 border-white hover:bg-blue-700 transition-colors shadow-lg z-10"
                                            title={t("settings.profile.uploadPhoto")}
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
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">{t("settings.profile.fullName")}</label>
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
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">{t("settings.profile.mobileNumber")}</label>
                                <div className="relative">
                                    <input
                                        type="tel"
                                        value={formData.mobileNumber ? `+91 ${formData.mobileNumber}` : ''}
                                        disabled
                                        className="w-full p-4 rounded-xl border-2 border-transparent bg-gray-50 font-bold text-gray-500 cursor-not-allowed"
                                    />
<<<<<<< HEAD
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-md">{t("settings.profile.verified")}</span>
=======
                                    {formData.mobileNumber && (
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-md">Verified</span>
                                    )}
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">{t("settings.profile.email")}</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder={t("settings.profile.emailPlaceholder")}
                                    value={formData.email || ''}
                                    onChange={handleChange}
                                    disabled={!isProfileEditing}
                                    className={`w-full p-4 rounded-xl border-2 font-bold text-gray-900 outline-none transition-all ${isProfileEditing
                                        ? "bg-white border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        : "bg-gray-50 border-transparent"
                                        }`}
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">{t("settings.profile.location")}</label>
                                <input
                                    type="text"
                                    name="farmLocation"
                                    value={formData.farmLocation || ''}
                                    onChange={handleChange}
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

                {/* 2. Farm & Business Details */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50 transition-all hover:shadow-2xl hover:shadow-gray-200/50">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-green-100/50 text-green-600 rounded-2xl shrink-0">
                                <Sprout className="w-6 h-6" />
                            </div>
                            <div className="flex items-center gap-3">
                                <h2 className="text-xl font-bold text-gray-900">{t("settings.farm.title")}</h2>
                                {!isFarmEditing && (
                                    <button
                                        onClick={() => setIsFarmEditing(true)}
                                        className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 hover:text-gray-900 transition-colors"
                                        title={t("settings.farm.edit")}
                                    >
                                        <PenSquare className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                        {isFarmEditing && (
                            <div className="flex gap-2">
                                <button
                                    onClick={() => { setIsFarmEditing(false); setFormData(user); }}
                                    className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors text-sm"
                                >
                                    {t("settings.profile.cancel")}
                                </button>
                                <button
                                    onClick={() => handleSave('farm')}
                                    className="px-4 py-2 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-600/20 text-sm flex items-center gap-2"
                                >
                                    <Save className="w-4 h-4" /> {t("settings.profile.save")}
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">{t("settings.farm.type")}</label>
                            <select
                                name="farmType"
                                value={formData.farmType || 'Individual Farmer'} // Assuming a default or initial value
                                onChange={handleChange}
                                disabled={!isFarmEditing}
                                className={`w-full p-4 rounded-xl border-2 font-bold text-gray-900 outline-none transition-all ${isFarmEditing
                                    ? "bg-white border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    : "bg-gray-50 border-transparent appearance-none"
                                    }`}
                            >
                                <option>{t("settings.farm.individual")}</option>
                                <option>{t("settings.farm.fpo")}</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">{t("settings.farm.size")}</label>
                            <input
                                type="number"
                                name="farmSize"
                                value={formData.farmSize || ''}
                                onChange={handleChange}
                                disabled={!isFarmEditing}
                                className={`w-full p-4 rounded-xl border-2 font-bold text-gray-900 outline-none transition-all ${isFarmEditing
                                    ? "bg-white border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    : "bg-gray-50 border-transparent"
                                    }`}
                            />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">{t("settings.farm.crops")}</label>
                            <div className={`p-4 rounded-xl border-2 min-h-[60px] transition-all flex flex-wrap gap-2 ${isFarmEditing ? "bg-white border-blue-200" : "bg-gray-50 border-transparent"
                                }`}>
                                {(formData.crops || ['Wheat', 'Rice']).map((crop: string) => (
                                    <span key={crop} className="px-4 py-1.5 bg-green-100 text-green-800 text-sm font-bold rounded-full border border-green-200 flex items-center gap-2">
                                        {crop}
                                        {isFarmEditing && <button className="hover:text-red-500"><X className="w-3 h-3" /></button>}
                                    </span>
                                ))}
                                {isFarmEditing && (
                                    <button className="px-4 py-1.5 bg-white text-gray-400 text-sm font-bold rounded-full border-2 border-dashed border-gray-300 hover:border-blue-400 hover:text-blue-500 transition-colors">
                                        {t("settings.farm.addCrop")}
                                    </button>
                                )}
                            </div>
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
                                <h2 className="text-xl font-bold text-gray-900">{t("settings.bank.title")}</h2>
                                <p className="text-sm text-gray-500">{t("settings.bank.subtitle")}</p>
                            </div>
                        </div>
                        <span className="px-4 py-1.5 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full flex items-center justify-center gap-1.5 border border-yellow-200 w-fit">
                            <Clock className="w-3.5 h-3.5" /> {t("settings.bank.pending")}
                        </span>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-100 rounded-2xl p-5 mb-8 flex items-start gap-4">
                        <div className="p-2 bg-yellow-100 rounded-full text-yellow-600 shrink-0">
                            <AlertCircle className="w-5 h-5" />
                        </div>
                        <div>
                            <h4 className="font-bold text-yellow-900">{t("settings.bank.actionRequired")}</h4>
                            <p className="text-sm text-yellow-800/80 mt-1 leading-relaxed">{t("settings.bank.actionMsg")}</p>
                        </div>
                    </div>





                    {!isBankEditing ? (
                        <div className="text-center py-8 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                            <p className="text-gray-500 font-medium mb-4">{t("settings.bank.noAccount")}</p>
                            <button
                                onClick={() => setIsBankEditing(true)}
                                className="px-6 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-colors shadow-lg"
                            >
                                {t("settings.bank.addDetails")}
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
                            <div className="space-y-2">
<<<<<<< HEAD
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">{t("settings.bank.holderName")}</label>
                                <input type="text" placeholder={t("settings.bank.holderPlaceholder")} className="w-full p-4 rounded-xl border-2 border-blue-200 bg-white font-bold text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none" />
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">{t("settings.bank.accountNumber")}</label>
                                    <input type="text" placeholder="XXXX XXXX XXXX" className="w-full p-4 rounded-xl border-2 border-blue-200 bg-white font-bold text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">{t("settings.bank.ifsc")}</label>
                                    <input type="text" placeholder="SBIN000XXXX" className="w-full p-4 rounded-xl border-2 border-blue-200 bg-white font-bold text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none uppercase" />
=======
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
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
                                </div>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    onClick={() => setIsBankEditing(false)}
                                    className="px-6 py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors"
                                >
                                    {t("settings.profile.cancel")}
                                </button>
                                <button
                                    onClick={() => handleSave('bank')}
                                    className="flex-1 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-colors shadow-lg"
                                >
                                    {t("settings.bank.saveVerify")}
                                </button>
                            </div>
                        </div>
                    )}
                </section>

                {/* 4. KYC & Verification */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-100/50 text-blue-600 rounded-2xl">
                                <FileCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">{t("settings.kyc.title")}</h2>
                                <p className="text-sm text-gray-500">{t("settings.kyc.subtitle")}</p>
                            </div>
                        </div>
                        <span className="px-4 py-1.5 bg-red-100 text-red-700 text-xs font-bold rounded-full flex items-center justify-center gap-1.5 border border-red-200 w-fit">
                            <AlertCircle className="w-3.5 h-3.5" /> {t("settings.kyc.notSubmitted")}
                        </span>
                    </div>

                    {!isKycEditing ? (
                        <div className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="p-4 rounded-xl bg-gray-50 border-2 border-dashed border-gray-200 flex items-center gap-4">
                                    <div className="p-2 bg-white rounded-lg shadow-sm">
                                        <FileCheck className="w-6 h-6 text-gray-400" />
                                    </div>
                                    <div>
<<<<<<< HEAD
                                        <h4 className="font-bold text-gray-700">{t("settings.kyc.aadhaarPan")}</h4>
                                        <p className="text-xs text-gray-400 font-medium">{t("settings.kyc.identityProof")}</p>
=======
                                        <h4 className="font-bold text-gray-700">Aadhaar / PAN</h4>
                                        <p className="text-xs text-gray-400 font-medium">
                                            {formData.kycDetails?.aadharNumber ? "Submitted" : "Not Submitted"}
                                        </p>
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
                                    </div>
                                </div>
                                <div className="p-4 rounded-xl bg-gray-50 border-2 border-dashed border-gray-200 flex items-center gap-4">
                                    <div className="p-2 bg-white rounded-lg shadow-sm">
                                        <Landmark className="w-6 h-6 text-gray-400" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-700">{t("settings.kyc.addressProof")}</h4>
                                        <p className="text-xs text-gray-400 font-medium">{t("settings.kyc.optional")}</p>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsKycEditing(true)}
                                className="w-full py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-colors shadow-lg flex items-center justify-center gap-2"
                            >
                                <Upload className="w-5 h-5" />
<<<<<<< HEAD
                                {t("settings.kyc.uploadUpdate")}
=======
                                Update Verification Details
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
                            <div className="space-y-4">
                                <div>
<<<<<<< HEAD
                                    <label className="block text-sm font-bold text-gray-700 mb-2">{t("settings.kyc.aadhaarLabel")}</label>
                                    <div className="border-2 border-dashed border-blue-200 rounded-xl p-8 bg-blue-50/50 text-center hover:bg-blue-50 transition-colors cursor-pointer group">
                                        <div className="p-3 bg-white rounded-full w-fit mx-auto shadow-sm mb-3 group-hover:scale-110 transition-transform">
                                            <Upload className="w-6 h-6 text-blue-500" />
                                        </div>
                                        <p className="font-bold text-blue-900">{t("settings.kyc.clickToUpload")}</p>
                                        <p className="text-xs text-blue-600 mt-1">{t("settings.kyc.fileFormat")}</p>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">{t("settings.kyc.addressLabel")}</label>
                                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 bg-gray-50 text-center hover:bg-gray-100 transition-colors cursor-pointer group">
                                        <div className="p-3 bg-white rounded-full w-fit mx-auto shadow-sm mb-3 group-hover:scale-110 transition-transform">
                                            <Upload className="w-6 h-6 text-gray-400" />
                                        </div>
                                        <p className="font-bold text-gray-600">{t("settings.kyc.clickToUpload")}</p>
                                        <p className="text-xs text-gray-400 mt-1">{t("settings.kyc.addressHint")}</p>
                                    </div>
=======
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Aadhaar Number</label>
                                    <input
                                        type="text"
                                        placeholder="XXXX XXXX XXXX"
                                        value={formData.kycDetails?.aadharNumber || ''}
                                        onChange={(e) => handleNestedChange('kycDetails', 'aadharNumber', e.target.value)}
                                        className="w-full p-4 rounded-xl border-2 border-blue-200 bg-white font-bold text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">PAN Number</label>
                                    <input
                                        type="text"
                                        placeholder="ABCDE1234F"
                                        value={formData.kycDetails?.panNumber || ''}
                                        onChange={(e) => handleNestedChange('kycDetails', 'panNumber', e.target.value)}
                                        className="w-full p-4 rounded-xl border-2 border-blue-200 bg-white font-bold text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none uppercase"
                                    />
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    onClick={() => setIsKycEditing(false)}
                                    className="px-6 py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors"
                                >
                                    {t("settings.profile.cancel")}
                                </button>
                                <button
                                    onClick={() => handleSave('kyc')}
                                    className="flex-1 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-colors shadow-lg"
                                >
                                    {t("settings.kyc.submitVerify")}
                                </button>
                            </div>
                        </div>
                    )}
                </section>

                {/* 5. Notification Settings */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-orange-100/50 text-orange-600 rounded-2xl">
                            <Bell className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">{t("settings.notification.title")}</h2>
                            <p className="text-sm text-gray-500">{t("settings.notification.subtitle")}</p>
                        </div>
                    </div>

                    <div className="space-y-1 divide-y divide-gray-100">
                        {['New Order Alerts', 'Crop Price Updates', 'Payment Confimations', 'Promotional Offers'].map((notify, i) => (
                            <div key={i} className="flex items-center justify-between py-4">
                                <span className="font-bold text-gray-700">{notify}</span>
                                <ToggleSwitch defaultChecked={i < 3} />
                            </div>
                        ))}
                    </div>
                </section>

                {/* 6. App Preferences */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50 transition-all hover:shadow-2xl hover:shadow-gray-200/50">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-pink-100/50 text-pink-600 rounded-2xl">
                            <Smartphone className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">{t("settings.app.title")}</h2>
                            <p className="text-sm text-gray-500">{t("settings.app.subtitle")}</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">{t("settings.app.mandi")}</label>
                            <select className="w-full p-4 rounded-xl border-2 border-transparent bg-gray-50 font-bold text-gray-900 outline-none focus:bg-white focus:border-pink-200 transition-all">
                                <option>Honeypur Mandi</option>
                                <option>Pune APMC</option>
                                <option>Mumbai Vashi</option>
                            </select>
                        </div>

                        <div className="flex items-center justify-between py-2 border-t border-gray-100 pt-6">
                            <div>
                                <span className="block font-bold text-gray-700">{t("settings.app.language")}</span>
                                <span className="text-xs text-gray-500">English / Hindi (हिंदी)</span>
                            </div>
                            <div className="flex bg-gray-100 p-1 rounded-xl">
                                <button className="px-4 py-2 bg-white text-gray-900 font-bold rounded-lg shadow-sm text-sm">English</button>
                                <button className="px-4 py-2 text-gray-500 font-medium rounded-lg hover:text-gray-900 text-sm">हिंदी</button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between py-2 border-t border-gray-100 pt-6">
                            <span className="font-bold text-gray-700">{t("settings.app.darkMode")}</span>
                            <ToggleSwitch />
                        </div>
                    </div>
                </section>

                {/* 7. Security & Login */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-red-100/50 text-red-600 rounded-2xl">
                            <Shield className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">{t("settings.security.title")}</h2>
                            <p className="text-sm text-gray-500">{t("settings.security.subtitle")}</p>
                        </div>
                    </div>

                    <button className="w-full flex items-center justify-between p-5 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors text-left group mb-6">
                        <span className="font-bold text-gray-700">{t("settings.security.changePassword")}</span>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-transform group-hover:translate-x-1" />
                    </button>
                    <div className="mt-4">
                        <button className="text-sm font-bold text-red-600 hover:underline">{t("settings.security.deleteAccount")}</button>
                    </div>
                </section>

                {/* 8. Help & Support */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-teal-100/50 text-teal-600 rounded-2xl">
                            <HelpCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">{t("settings.help.title")}</h2>
                            <p className="text-sm text-gray-500">{t("settings.help.subtitle")}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* <button className="p-4 bg-gray-50 rounded-2xl font-bold text-gray-700 hover:bg-gray-100 transition-colors text-left flex flex-col gap-2">
                            <HelpCircle className="w-6 h-6 text-gray-400" />
                            FAQs
                        </button>
                        <button className="p-4 bg-gray-50 rounded-2xl font-bold text-gray-700 hover:bg-gray-100 transition-colors text-left flex flex-col gap-2">
                            <Smartphone className="w-6 h-6 text-gray-400" />
                            Contact Support
                        </button> */}
                        <button className="col-span-2 p-4 bg-green-50 text-green-700 rounded-2xl font-bold hover:bg-green-100 transition-colors border border-green-100 flex items-center justify-center gap-2">
                            <span className="flex items-center justify-center w-6 h-6 bg-green-600 text-white rounded-full text-xs">W</span>
                            {t("settings.help.whatsapp")}
                        </button>
                        <button
                            onClick={() => setIsReportModalOpen(true)}
                            className="col-span-2 p-4 bg-gray-50 text-gray-600 rounded-2xl font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                        >
                            {t("settings.help.report")}
                        </button>
                    </div>
                </section>

                <button className="w-full py-4 bg-red-50 text-red-600 font-bold text-lg rounded-2xl border-2 border-red-100 hover:bg-red-100 transition-colors flex items-center justify-center gap-2 group">
                    <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    {t("settings.security.logout")}
                </button>
            </div>

            <p className="text-center text-xs text-gray-400 font-bold">Version 1.2.0 • SmartFasal</p>

            {/* Request Delete Confirmation Modal */}
            {isDeleteModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl scale-100 animate-in zoom-in-95 duration-200 text-center">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                            <Trash2 className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-black text-gray-900 mb-2">{t("settings.profile.removePhotoTitle")}</h3>
                        <p className="text-gray-500 mb-6 text-sm">{t("settings.profile.removePhotoMsg")}</p>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setIsDeleteModalOpen(false)}
                                className="flex-1 py-3 text-gray-700 font-bold hover:bg-gray-100 rounded-xl transition-colors bg-gray-50"
                            >
                                {t("settings.profile.cancel")}
                            </button>
                            <button
                                onClick={confirmDeleteImage}
                                className="flex-1 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 active:scale-95"
                            >
                                {t("settings.profile.yesRemove")}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Report Problem Modal */}
            {isReportModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-2xl font-black text-gray-900">{t("settings.help.reportTitle")}</h3>
                            <button
                                onClick={() => setIsReportModalOpen(false)}
                                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsReportModalOpen(false); }}>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">{t("settings.help.subject")}</label>
                                <select className="w-full p-4 bg-gray-50 rounded-xl border-2 border-transparent focus:bg-white focus:border-blue-200 outline-none font-bold text-gray-900 transition-all">
                                    <option>{t("settings.help.techIssue")}</option>
                                    <option>{t("settings.help.paymentIssue")}</option>
                                    <option>{t("settings.help.accountRelated")}</option>
                                    <option>{t("settings.help.other")}</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">{t("settings.help.description")}</label>
                                <textarea
                                    rows={4}
                                    placeholder={t("settings.help.descPlaceholder")}
                                    className="w-full p-4 bg-gray-50 rounded-xl border-2 border-transparent focus:bg-white focus:border-blue-200 outline-none font-medium text-gray-900 transition-all resize-none"
                                ></textarea>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsReportModalOpen(false)}
                                    className="flex-1 py-4 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors"
                                >
                                    {t("settings.profile.cancel")}
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-all shadow-lg shadow-gray-900/20 active:scale-95"
                                >
                                    {t("settings.help.submit")}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Image Crop Modal */}
            {isCropModalOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex flex-col animate-in fade-in duration-200">
                    <div className="flex-1 relative bg-black/90">
                        <div className="absolute top-4 right-4 z-50">
                            <button
                                onClick={() => { setIsCropModalOpen(false); setImageSrc(null); }}
                                className="p-2 bg-white/10 rounded-full hover:bg-white/20 text-white transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="h-full w-full relative" style={{ minHeight: '400px' }}>
                            <Cropper
                                image={imageSrc || ""}
                                crop={crop}
                                zoom={zoom} // Added zoom back
                                rotation={rotation}
                                aspect={1}
                                onCropChange={setCrop}
                                onCropComplete={onCropComplete}
                                onZoomChange={setZoom}
                                onRotationChange={setRotation}
                            />
                        </div>
                    </div>

                    <div className="bg-white p-6 border-t border-gray-100">
                        <div className="max-w-xl mx-auto space-y-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="flex justify-between text-sm font-bold text-gray-700 mb-2">
                                        <span>Zoom</span>
                                        <span className="text-gray-500">{zoom.toFixed(1)}x</span>
                                    </label>
                                    <input
                                        type="range"
                                        value={zoom}
                                        min={1}
                                        max={3}
                                        step={0.02}
                                        aria-labelledby="Zoom"
                                        onChange={(e) => setZoom(Number(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                    />
                                </div>
                                <div>
                                    <label className="flex justify-between text-sm font-bold text-gray-700 mb-2">
                                        <span>Rotation</span>
                                        <span className="text-gray-500">{rotation}°</span>
                                    </label>
                                    <input
                                        type="range"
                                        value={rotation}
                                        min={0}
                                        max={360}
                                        step={1}
                                        aria-labelledby="Rotation"
                                        onChange={(e) => setRotation(Number(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => { setIsCropModalOpen(false); setImageSrc(null); }}
                                    className="flex-1 py-3 text-gray-700 font-bold hover:bg-gray-100 rounded-xl transition-colors bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSaveCrop}
                                    className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
                                >
                                    Save & Upload
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Photo Options Modal */}
            {isPhotoOptionsOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-end md:items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl scale-100 animate-in slide-in-from-bottom-10 md:zoom-in-95 duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-black text-gray-900">Profile Photo</h3>
                            <button
                                onClick={() => setIsPhotoOptionsOpen(false)}
                                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>
                        <div className="space-y-3">
                            <button
                                onClick={handleUploadNewPhoto}
                                className="w-full py-4 bg-gray-900 text-white font-bold rounded-2xl hover:bg-gray-800 transition-all flex items-center justify-center gap-3"
                            >
                                <Camera className="w-5 h-5" />
                                Upload New Photo
                            </button>
                            <button
                                onClick={handleEditCurrentPhoto}
                                className="w-full py-4 bg-gray-50 text-gray-900 font-bold rounded-2xl hover:bg-gray-100 transition-all flex items-center justify-center gap-3 border-2 border-gray-100"
                            >
                                <PenSquare className="w-5 h-5" />
                                Edit Current Photo
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// Simple Helper Components (Same as before)
const XIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6 6 18" /><path d="m6 6 12 12" />
    </svg>
)

const ToggleSwitch = ({ defaultChecked = false }: { defaultChecked?: boolean }) => {
    const [checked, setChecked] = useState(defaultChecked);
    return (
        <button
            onClick={() => setChecked(!checked)}
            className={`w-14 h-8 rounded-full transition-colors relative ${checked ? 'bg-green-500' : 'bg-gray-200'}`}
        >
            <span className={`absolute top-1 left-1 bg-white w-6 h-6 rounded-full shadow-md transition-transform ${checked ? 'translate-x-6' : 'translate-x-0'}`} />
        </button>
    )
}
