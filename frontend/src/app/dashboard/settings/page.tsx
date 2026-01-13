"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
    CheckCircle2,
    AlertCircle,
    Clock,
    Upload,
    PenSquare,
    Save,
    X,
    ArrowLeft
} from "lucide-react";

export default function SettingsPage() {
    const router = useRouter();
    // State for different edit modes
    const [isProfileEditing, setIsProfileEditing] = useState(false);
    const [isFarmEditing, setIsFarmEditing] = useState(false);
    const [isBankEditing, setIsBankEditing] = useState(false);
    const [isKycEditing, setIsKycEditing] = useState(false);
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);

    return (
        <div className="max-w-4xl mx-auto py-8">
            <button
                onClick={() => router.back()}
                className="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-bold mb-6 px-4 transition-colors"
            >
                <ArrowLeft className="w-5 h-5" />
                
            </button>
            <h1 className="text-3xl font-black text-gray-900 mb-2 px-4">Account Settings</h1>
            <p className="text-gray-500 px-4 mb-8">Manage your profile, farm details, and preferences.</p>

            <div className="space-y-8 px-4 pb-20">

                {/* 1. Profile Settings */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50 transition-all hover:shadow-2xl hover:shadow-gray-200/50">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-100/50 text-blue-600 rounded-2xl">
                                <User className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">Personal Profile</h2>
                                <p className="text-sm text-gray-500">Your personal identity details</p>
                            </div>
                        </div>
                        {!isProfileEditing ? (
                            <button
                                onClick={() => setIsProfileEditing(true)}
                                className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all active:scale-95 shadow-lg shadow-gray-900/20"
                            >
                                <PenSquare className="w-4 h-4" /> Edit
                            </button>
                        ) : (
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setIsProfileEditing(false)}
                                    className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => setIsProfileEditing(false)}
                                    className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-600/20"
                                >
                                    <Save className="w-4 h-4" /> Save
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        {/* Avatar */}
                        <div className="relative group mx-auto md:mx-0">
                            <div className="w-28 h-28 bg-gradient-to-br from-green-100 to-emerald-200 rounded-full flex items-center justify-center text-green-800 font-black text-4xl border-[6px] border-white shadow-2xl">
                                R
                            </div>
                            {isProfileEditing && (
                                <button className="absolute bottom-1 right-1 p-2 bg-blue-600 text-white rounded-full border-2 border-white hover:bg-blue-700 transition-colors shadow-lg">
                                    <Camera className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        {/* Fields */}
                        <div className="flex-1 w-full grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Full Name</label>
                                <input
                                    type="text"
                                    defaultValue="Ramesh Kumar"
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
                                        defaultValue="+91 98765 43210"
                                        disabled
                                        className="w-full p-4 rounded-xl border-2 border-transparent bg-gray-50 font-bold text-gray-500 cursor-not-allowed"
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-md">Verified</span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Email (Optional)</label>
                                <input
                                    type="email"
                                    placeholder="Add email address"
                                    defaultValue="ramesh@example.com"
                                    disabled={!isProfileEditing}
                                    className={`w-full p-4 rounded-xl border-2 font-bold text-gray-900 outline-none transition-all ${isProfileEditing
                                        ? "bg-white border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        : "bg-gray-50 border-transparent"
                                        }`}
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Village / City</label>
                                <input
                                    type="text"
                                    defaultValue="Honeypur, Pune, Maharashtra"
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
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-green-100/50 text-green-600 rounded-2xl">
                                <Sprout className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">Farm Details</h2>
                                <p className="text-sm text-gray-500">Your agricultural information</p>
                            </div>
                        </div>
                        {!isFarmEditing ? (
                            <button
                                onClick={() => setIsFarmEditing(true)}
                                className="flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all active:scale-95"
                            >
                                <PenSquare className="w-4 h-4" /> Edit
                            </button>
                        ) : (
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setIsFarmEditing(false)}
                                    className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => setIsFarmEditing(false)}
                                    className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-600/20"
                                >
                                    <Save className="w-4 h-4" /> Save
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Farm Type</label>
                            <select
                                disabled={!isFarmEditing}
                                className={`w-full p-4 rounded-xl border-2 font-bold text-gray-900 outline-none transition-all ${isFarmEditing
                                    ? "bg-white border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    : "bg-gray-50 border-transparent appearance-none"
                                    }`}
                            >
                                <option>Individual Farmer</option>
                                <option>FPO / Group</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Farm Size (Acres)</label>
                            <input
                                type="number"
                                defaultValue="5.5"
                                disabled={!isFarmEditing}
                                className={`w-full p-4 rounded-xl border-2 font-bold text-gray-900 outline-none transition-all ${isFarmEditing
                                    ? "bg-white border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    : "bg-gray-50 border-transparent"
                                    }`}
                            />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Main Crops</label>
                            <div className={`p-4 rounded-xl border-2 min-h-[60px] transition-all flex flex-wrap gap-2 ${isFarmEditing ? "bg-white border-blue-200" : "bg-gray-50 border-transparent"
                                }`}>
                                {['Wheat', 'Rice', 'Tomato', 'Potato'].map(crop => (
                                    <span key={crop} className="px-4 py-1.5 bg-green-100 text-green-800 text-sm font-bold rounded-full border border-green-200 flex items-center gap-2">
                                        {crop}
                                        {isFarmEditing && <button className="hover:text-red-500"><XIcon /></button>}
                                    </span>
                                ))}
                                {isFarmEditing && (
                                    <button className="px-4 py-1.5 bg-white text-gray-400 text-sm font-bold rounded-full border-2 border-dashed border-gray-300 hover:border-blue-400 hover:text-blue-500 transition-colors">
                                        + Add Crop
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. Bank & Payment Settings */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-purple-100/50 text-purple-600 rounded-2xl">
                                <Landmark className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">Bank & Payments</h2>
                                <p className="text-sm text-gray-500">Manage your financial details</p>
                            </div>
                        </div>
                        <span className="px-4 py-1.5 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full flex items-center gap-1.5 border border-yellow-200">
                            <Clock className="w-3.5 h-3.5" /> Verification Pending
                        </span>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-100 rounded-2xl p-5 mb-8 flex items-start gap-4">
                        <div className="p-2 bg-yellow-100 rounded-full text-yellow-600 shrink-0">
                            <AlertCircle className="w-5 h-5" />
                        </div>
                        <div>
                            <h4 className="font-bold text-yellow-900">Action Required</h4>
                            <p className="text-sm text-yellow-800/80 mt-1 leading-relaxed">Please add your bank details to receive payments directly to your account. Your account must be verified before payouts.</p>
                        </div>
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
                                <input type="text" placeholder="As per passbook" className="w-full p-4 rounded-xl border-2 border-blue-200 bg-white font-bold text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none" />
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Account Number</label>
                                    <input type="text" placeholder="XXXX XXXX XXXX" className="w-full p-4 rounded-xl border-2 border-blue-200 bg-white font-bold text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">IFSC Code</label>
                                    <input type="text" placeholder="SBIN000XXXX" className="w-full p-4 rounded-xl border-2 border-blue-200 bg-white font-bold text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none uppercase" />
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
                                    onClick={() => setIsBankEditing(false)}
                                    className="flex-1 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-colors shadow-lg"
                                >
                                    Save & Request Verification
                                </button>
                            </div>
                        </div>
                    )}
                </section>

                {/* 4. KYC & Verification */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-100/50 text-blue-600 rounded-2xl">
                                <FileCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">KYC & Verification</h2>
                                <p className="text-sm text-gray-500">Platform trust & compliance</p>
                            </div>
                        </div>
                        <span className="px-4 py-1.5 bg-red-100 text-red-700 text-xs font-bold rounded-full flex items-center gap-1.5 border border-red-200">
                            <AlertCircle className="w-3.5 h-3.5" /> Not submitted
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
                                        <h4 className="font-bold text-gray-700">Aadhaar / PAN</h4>
                                        <p className="text-xs text-gray-400 font-medium">Identity Proof</p>
                                    </div>
                                </div>
                                <div className="p-4 rounded-xl bg-gray-50 border-2 border-dashed border-gray-200 flex items-center gap-4">
                                    <div className="p-2 bg-white rounded-lg shadow-sm">
                                        <Landmark className="w-6 h-6 text-gray-400" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-700">Address Proof</h4>
                                        <p className="text-xs text-gray-400 font-medium">Optional</p>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsKycEditing(true)}
                                className="w-full py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-colors shadow-lg flex items-center justify-center gap-2"
                            >
                                <Upload className="w-5 h-5" />
                                Upload / Update Documents
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Aadhaar Card / PAN Card</label>
                                    <div className="border-2 border-dashed border-blue-200 rounded-xl p-8 bg-blue-50/50 text-center hover:bg-blue-50 transition-colors cursor-pointer group">
                                        <div className="p-3 bg-white rounded-full w-fit mx-auto shadow-sm mb-3 group-hover:scale-110 transition-transform">
                                            <Upload className="w-6 h-6 text-blue-500" />
                                        </div>
                                        <p className="font-bold text-blue-900">Click to upload or drag and drop</p>
                                        <p className="text-xs text-blue-600 mt-1">PDF, JPG or PNG (Max 5MB)</p>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Address Proof (Optional)</label>
                                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 bg-gray-50 text-center hover:bg-gray-100 transition-colors cursor-pointer group">
                                        <div className="p-3 bg-white rounded-full w-fit mx-auto shadow-sm mb-3 group-hover:scale-110 transition-transform">
                                            <Upload className="w-6 h-6 text-gray-400" />
                                        </div>
                                        <p className="font-bold text-gray-600">Click to upload or drag and drop</p>
                                        <p className="text-xs text-gray-400 mt-1">Utility Bill, Rent Agreement etc.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    onClick={() => setIsKycEditing(false)}
                                    className="px-6 py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => setIsKycEditing(false)}
                                    className="flex-1 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-colors shadow-lg"
                                >
                                    Submit for Verification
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
                            <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
                            <p className="text-sm text-gray-500">Customize how we contact you</p>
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
                            <h2 className="text-xl font-bold text-gray-900">App Preferences</h2>
                            <p className="text-sm text-gray-500">Personalize your experience</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Preferred Mandi</label>
                            <select className="w-full p-4 rounded-xl border-2 border-transparent bg-gray-50 font-bold text-gray-900 outline-none focus:bg-white focus:border-pink-200 transition-all">
                                <option>Honeypur Mandi</option>
                                <option>Pune APMC</option>
                                <option>Mumbai Vashi</option>
                            </select>
                        </div>

                        <div className="flex items-center justify-between py-2 border-t border-gray-100 pt-6">
                            <div>
                                <span className="block font-bold text-gray-700">App Language</span>
                                <span className="text-xs text-gray-500">English / Hindi (हिंदी)</span>
                            </div>
                            <div className="flex bg-gray-100 p-1 rounded-xl">
                                <button className="px-4 py-2 bg-white text-gray-900 font-bold rounded-lg shadow-sm text-sm">English</button>
                                <button className="px-4 py-2 text-gray-500 font-medium rounded-lg hover:text-gray-900 text-sm">हिंदी</button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between py-2 border-t border-gray-100 pt-6">
                            <span className="font-bold text-gray-700">Dark Mode</span>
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

                {/* 8. Help & Support */}
                <section className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-teal-100/50 text-teal-600 rounded-2xl">
                            <HelpCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">Help & Support</h2>
                            <p className="text-sm text-gray-500">We are here to help you</p>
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
                            WhatsApp Support
                        </button>
                        <button
                            onClick={() => setIsReportModalOpen(true)}
                            className="col-span-2 p-4 bg-gray-50 text-gray-600 rounded-2xl font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                        >
                            Report a Problem
                        </button>
                    </div>
                </section>

                <button className="w-full py-4 bg-red-50 text-red-600 font-bold text-lg rounded-2xl border-2 border-red-100 hover:bg-red-100 transition-colors flex items-center justify-center gap-2 group">
                    <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    Log Out
                </button>
            </div>

            <p className="text-center text-xs text-gray-400 font-bold">Version 1.2.0 • SmartFasal</p>

            {/* Report Problem Modal */}
            {isReportModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-2xl font-black text-gray-900">Report a Problem</h3>
                            <button
                                onClick={() => setIsReportModalOpen(false)}
                                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsReportModalOpen(false); }}>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                                <select className="w-full p-4 bg-gray-50 rounded-xl border-2 border-transparent focus:bg-white focus:border-blue-200 outline-none font-bold text-gray-900 transition-all">
                                    <option>Technical Issue</option>
                                    <option>Payment Issue</option>
                                    <option>Account Related</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                                <textarea
                                    rows={4}
                                    placeholder="Please describe the issue in detail..."
                                    className="w-full p-4 bg-gray-50 rounded-xl border-2 border-transparent focus:bg-white focus:border-blue-200 outline-none font-medium text-gray-900 transition-all resize-none"
                                ></textarea>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsReportModalOpen(false)}
                                    className="flex-1 py-4 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-all shadow-lg shadow-gray-900/20 active:scale-95"
                                >
                                    Submit Report
                                </button>
                            </div>
                        </form>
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
