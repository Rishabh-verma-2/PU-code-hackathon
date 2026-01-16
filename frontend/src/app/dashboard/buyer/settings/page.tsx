"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, User, Shield, Bell, Save, Camera, CreditCard, Lock, Eye, Plus, ChevronDown, Check } from "lucide-react";
import toast from "react-hot-toast";

export default function BuyerSettingsPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'General' | 'Privacy & Security' | 'Payment Methods' | 'Notifications'>('General');
    const [isLanguageOpen, setIsLanguageOpen] = useState(false);

    const languages = [
        "English (India)",
        "Hindi",
        "Kannada",
        "Telugu",
        "Tamil",
        "Malayalam",
        "Marathi",
        "Punjabi"
    ];

    // Mock User State
    const [user, setUser] = useState({
        name: "FreshMart Retail",
        email: "purchasing@freshmart.com",
        phone: "+91 98765 43210",
        location: "Koramangala, Bangalore, KA",
        language: "English (India)",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
    });

    const [privacySettings, setPrivacySettings] = useState({
        profileVisibility: true
    });

    const [notificationSettings, setNotificationSettings] = useState({
        email: {
            orderUpdates: true,
            priceAlerts: true,
            promotionalEmails: false
        },
        sms: {
            orderDelivery: true,
            otpVerification: true
        }
    });

    const handleNotificationToggle = (type: 'email' | 'sms', key: string) => {
        setNotificationSettings(prev => ({
            ...prev,
            [type]: {
                ...prev[type],
                // @ts-ignore
                [key]: !prev[type][key]
            }
        }));
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Settings saved successfully!");
    };

    return (
        <div className="p-4 md:p-8 pb-20 max-w-5xl mx-auto space-y-6">
            {/* Header / Back Button */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => router.back()}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors text-slate-500 hover:text-slate-700"
                >
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <h1 className="text-2xl font-black text-slate-800">Account Settings</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Sidebar Navigation */}
                <div className="md:col-span-1 space-y-2">
                    <button
                        onClick={() => setActiveTab('General')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-3 transition-all ${activeTab === 'General' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-500 hover:bg-white hover:text-gray-900'}`}
                    >
                        <User className="w-5 h-5" /> General
                    </button>
                    <button
                        onClick={() => setActiveTab('Privacy & Security')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-3 transition-all ${activeTab === 'Privacy & Security' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-500 hover:bg-white hover:text-gray-900'}`}
                    >
                        <Shield className="w-5 h-5" /> Privacy & Security
                    </button>
                    <button
                        onClick={() => setActiveTab('Payment Methods')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-3 transition-all ${activeTab === 'Payment Methods' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-500 hover:bg-white hover:text-gray-900'}`}
                    >
                        <CreditCard className="w-5 h-5" /> Payment Methods
                    </button>
                    <button
                        onClick={() => setActiveTab('Notifications')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-3 transition-all ${activeTab === 'Notifications' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-500 hover:bg-white hover:text-gray-900'}`}
                    >
                        <Bell className="w-5 h-5" /> Notifications
                    </button>
                </div>

                {/* Main Content Area */}
                <div className="md:col-span-3">
                    <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm animate-in fade-in slide-in-from-right-4 duration-300">
                        {/* GENERAL SETTINGS */}
                        {activeTab === 'General' && (
                            <form onSubmit={handleSave} className="space-y-6">
                                <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-gray-50">
                                    <div className="relative group">
                                        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
                                            <Image
                                                src={user.avatar}
                                                alt="Profile"
                                                width={96}
                                                height={96}
                                                className="object-cover w-full h-full"
                                                unoptimized
                                            />
                                        </div>
                                        <button type="button" className="absolute bottom-0 right-0 p-2 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 transition-colors">
                                            <Camera className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div className="text-center sm:text-left">
                                        <h3 className="text-lg font-bold text-gray-900">Profile Photo</h3>
                                        <p className="text-xs text-gray-500 mt-1">Accepts JPG, PNG or GIF. Max size 2MB.</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Display Name</label>
                                        <input
                                            type="text"
                                            value={user.name}
                                            onChange={(e) => setUser({ ...user, name: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-100 font-medium text-gray-900 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Phone Number</label>
                                        <input
                                            type="text"
                                            value={user.phone}
                                            onChange={(e) => setUser({ ...user, phone: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-100 font-medium text-gray-900 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-bold text-gray-700">Email Address</label>
                                        <input
                                            type="email"
                                            value={user.email}
                                            onChange={(e) => setUser({ ...user, email: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-100 font-medium text-gray-900 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-bold text-gray-700">Location</label>
                                        <input
                                            type="text"
                                            value={user.location}
                                            onChange={(e) => setUser({ ...user, location: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-100 font-medium text-gray-900 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2 relative">
                                        <label className="text-sm font-bold text-gray-700">Language Preference</label>
                                        <button
                                            type="button"
                                            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                                            className="w-full px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 border border-transparent focus:border-blue-200 focus:ring-4 focus:ring-blue-50 font-medium text-gray-900 transition-all flex items-center justify-between"
                                        >
                                            <span className="flex items-center gap-2">
                                                <span className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-600">
                                                    {user.language.charAt(0)}
                                                </span>
                                                {user.language}
                                            </span>
                                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isLanguageOpen ? 'rotate-180' : ''}`} />
                                        </button>

                                        {isLanguageOpen && (
                                            <>
                                                <div className="fixed inset-0 z-10" onClick={() => setIsLanguageOpen(false)}></div>
                                                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 z-20 max-h-60 overflow-y-auto py-2 animate-in fade-in zoom-in-95 duration-200">
                                                    {languages.map((lang) => (
                                                        <button
                                                            key={lang}
                                                            type="button"
                                                            onClick={() => {
                                                                setUser({ ...user, language: lang });
                                                                setIsLanguageOpen(false);
                                                            }}
                                                            className="w-full px-4 py-2.5 text-left hover:bg-gray-50 flex items-center justify-between group transition-colors"
                                                        >
                                                            <span className={`font-medium ${user.language === lang ? 'text-blue-600' : 'text-gray-700'}`}>
                                                                {lang}
                                                            </span>
                                                            {user.language === lang && (
                                                                <Check className="w-4 h-4 text-blue-600" />
                                                            )}
                                                        </button>
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>

                                <div className="pt-4 flex justify-end">
                                    <button type="submit" className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2">
                                        <Save className="w-5 h-5" /> Save Changes
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* PRIVACY & SECURITY SETTINGS */}
                        {activeTab === 'Privacy & Security' && (
                            <form onSubmit={handleSave} className="space-y-8">
                                <div className="space-y-6">
                                    <h3 className="text-lg font-bold text-gray-900 border-b border-gray-50 pb-4 flex items-center gap-2">
                                        <Lock className="w-5 h-5 text-gray-400" /> Change Password
                                    </h3>

                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700">Current Password</label>
                                            <input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-100 font-medium text-gray-900" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700">New Password</label>
                                            <input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-100 font-medium text-gray-900" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700">Confirm New Password</label>
                                            <input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-100 font-medium text-gray-900" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h3 className="text-lg font-bold text-gray-900 border-b border-gray-50 pb-4 flex items-center gap-2">
                                        <Eye className="w-5 h-5 text-gray-400" /> Privacy
                                    </h3>
                                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                        <div>
                                            <span className="font-bold text-gray-700 block">Profile Visibility</span>
                                            <span className="text-xs text-gray-500">Allow others to see your profile details</span>
                                        </div>
                                        <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                                            <input
                                                type="checkbox"
                                                checked={privacySettings.profileVisibility}
                                                onChange={() => setPrivacySettings(prev => ({ ...prev, profileVisibility: !prev.profileVisibility }))}
                                                className={`toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-blue-600 transition-transform duration-200 ${privacySettings.profileVisibility ? 'translate-x-6' : 'translate-x-0'}`}
                                                style={{ right: 0 }}
                                            />
                                            <label
                                                onClick={() => setPrivacySettings(prev => ({ ...prev, profileVisibility: !prev.profileVisibility }))}
                                                className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${privacySettings.profileVisibility ? 'bg-blue-200' : 'bg-gray-300'}`}
                                            ></label>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 flex justify-end">
                                    <button type="submit" className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2">
                                        <Save className="w-5 h-5" /> Save Changes
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* PAYMENT METHODS */}
                        {activeTab === 'Payment Methods' && (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-bold text-gray-900">Saved Cards & UPI</h3>
                                    <button className="flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
                                        <Plus className="w-4 h-4" /> Add New
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    {/* Mock Card 1 */}
                                    <div className="p-4 border border-gray-100 rounded-xl flex items-center justify-between hover:shadow-md transition-shadow group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-8 bg-gradient-to-r from-gray-700 to-gray-900 rounded flex items-center justify-center text-white text-[10px] font-bold">
                                                VISA
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">**** **** **** 4242</p>
                                                <p className="text-xs text-gray-400">Expires 12/28</p>
                                            </div>
                                        </div>
                                        <button className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all text-sm font-medium">Remove</button>
                                    </div>

                                    {/* Mock Card 2 */}
                                    <div className="p-4 border border-gray-100 rounded-xl flex items-center justify-between hover:shadow-md transition-shadow group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center text-white text-[10px] font-bold">
                                                RuPay
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">**** **** **** 8899</p>
                                                <p className="text-xs text-gray-400">Expires 09/26</p>
                                            </div>
                                        </div>
                                        <button className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all text-sm font-medium">Remove</button>
                                    </div>

                                    {/* UPI */}
                                    <div className="p-4 border border-gray-100 rounded-xl flex items-center justify-between hover:shadow-md transition-shadow group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center text-orange-600 text-[10px] font-bold">
                                                UPI
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">freshmart@oksbi</p>
                                                <p className="text-xs text-green-600 font-bold flex items-center gap-1">Verified <Shield className="w-3 h-3" /></p>
                                            </div>
                                        </div>
                                        <button className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all text-sm font-medium">Remove</button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* NOTIFICATIONS SETTINGS */}
                        {activeTab === 'Notifications' && (
                            <div className="space-y-8">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-4">Email Notifications</h3>
                                    <div className="space-y-4">
                                        {[
                                            { label: 'Order Updates', key: 'orderUpdates' },
                                            { label: 'Price Alerts', key: 'priceAlerts' },
                                            { label: 'Promotional Emails', key: 'promotionalEmails' }
                                        ].map((item) => (
                                            <div key={item.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                                <span className="font-medium text-gray-700">{item.label}</span>
                                                <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                                                    <input
                                                        type="checkbox"
                                                        checked={notificationSettings.email[item.key as keyof typeof notificationSettings.email]}
                                                        onChange={() => handleNotificationToggle('email', item.key)}
                                                        className={`toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-blue-600 transition-transform duration-200 ${notificationSettings.email[item.key as keyof typeof notificationSettings.email] ? 'translate-x-6' : 'translate-x-0'}`}
                                                        style={{ right: 0 }}
                                                    />
                                                    <label
                                                        onClick={() => handleNotificationToggle('email', item.key)}
                                                        className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${notificationSettings.email[item.key as keyof typeof notificationSettings.email] ? 'bg-blue-200' : 'bg-gray-300'}`}
                                                    ></label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-4">SMS Notifications</h3>
                                    <div className="space-y-4">
                                        {[
                                            { label: 'Order Delivery', key: 'orderDelivery' },
                                            { label: 'OTP Verification', key: 'otpVerification' }
                                        ].map((item) => (
                                            <div key={item.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                                <span className="font-medium text-gray-700">{item.label}</span>
                                                <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                                                    <input
                                                        type="checkbox"
                                                        checked={notificationSettings.sms[item.key as keyof typeof notificationSettings.sms]}
                                                        onChange={() => handleNotificationToggle('sms', item.key)}
                                                        className={`toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-blue-600 transition-transform duration-200 ${notificationSettings.sms[item.key as keyof typeof notificationSettings.sms] ? 'translate-x-6' : 'translate-x-0'}`}
                                                        style={{ right: 0 }}
                                                    />
                                                    <label
                                                        onClick={() => handleNotificationToggle('sms', item.key)}
                                                        className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${notificationSettings.sms[item.key as keyof typeof notificationSettings.sms] ? 'bg-blue-200' : 'bg-gray-300'}`}
                                                    ></label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
