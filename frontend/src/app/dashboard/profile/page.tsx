"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authService } from "@/services/authService";
import { useLanguage } from "@/context/LanguageContext";
import {
    MapPin,
    Star,
    CheckCircle2,
    Sprout,
    Calendar,
    Truck,
    Clock,
    MessageSquare,
    Leaf,
    ArrowRight,
    X,
    PenSquare,
    ShieldCheck,
    TrendingUp,
    Check,
    Wallet,
    ArrowLeft
} from "lucide-react";

import { listingService } from "@/services/listingService";
import { subscriptionService } from "@/services/subscriptionService";
import { Crown } from "lucide-react";

export default function ProfilePage() {
    const router = useRouter();
    const { t } = useLanguage();
    const [isListingsModalOpen, setIsListingsModalOpen] = useState(false);
    const [isEarningsModalOpen, setIsEarningsModalOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const [activeListings, setActiveListings] = useState<any[]>([]);
    const [isLoadingListings, setIsLoadingListings] = useState(true);
    const [subscription, setSubscription] = useState<any>(null);

    useEffect(() => {
        const fetchUser = async () => {
            const userData = await authService.getCurrentUser();
            if (userData) setUser(userData);
            else {
                const stored = localStorage.getItem('user');
                if (stored) setUser(JSON.parse(stored));
            }
        };

        const fetchSubscription = async () => {
            try {
                const data = await subscriptionService.getMySubscription();
                if (data.success && data.subscription) {
                    setSubscription(data.subscription);
                }
            } catch (error) {
                console.error("Failed to fetch subscription");
            }
        };

        const fetchListings = async () => {
            try {
                const response = await listingService.getMyListings();
                if (response.success && Array.isArray(response.data)) {
                    const active = response.data.filter((l: any) => l.status === 'available');
                    setActiveListings(active);
                }
            } catch (error) {
                console.error("Failed to fetch listings", error);
            } finally {
                setIsLoadingListings(false);
            }
        };

        fetchUser();
        fetchSubscription();
        fetchListings();
    }, []);

    if (!user) return <div className="p-10 text-center">{t("profile.loading")}</div>;

    return (
        <div className="max-w-5xl mx-auto pt-2 px-4 pb-24">
            <button
                onClick={() => router.back()}
                className="fixed top-24 left-4 z-40 flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-gray-100 text-gray-600 hover:text-gray-900 font-bold transition-all hover:shadow-md"
            >
                <ArrowLeft className="w-5 h-5" />

            </button>

            {/* 1. Profile Header */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl shadow-gray-200/50 mb-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-32 bg-linear-to-r from-green-50 to-emerald-50 z-0"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-start gap-6 pt-12">
                    <div className="relative w-32 h-32 bg-white rounded-full p-2 shadow-xl shrink-0 mx-auto md:mx-0">
                        <div className="w-full h-full bg-linear-to-br from-green-100 to-emerald-200 rounded-full flex items-center justify-center text-green-800 font-black text-4xl border-4 border-white overflow-hidden">
                            {user.profilePicture ? (
                                <img src={user.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                user.name?.charAt(0).toUpperCase() || "F"
                            )}
                        </div>
                        {user.isVerified && user.kycDetails?.aadharNumber && user.bankDetails?.accountNumber && (
                            <div className="absolute -bottom-2 -right-2 bg-white p-1.5 rounded-full shadow-lg">
                                <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-1.5 rounded-full">
                                    <Check className="w-4 h-4 stroke-[4]" />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 text-center md:text-left space-y-2">
                        <div className="flex flex-col md:flex-row items-center gap-3 mb-1">
                            <h1 className="text-3xl font-black text-gray-900 flex items-center gap-2">
                                {user.name}
                                {subscription && subscription.plan !== "Saathi" && (
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border ${subscription.plan === 'Unnati'
                                        ? 'bg-purple-100 text-purple-700 border-purple-200'
                                        : 'bg-blue-100 text-blue-700 border-blue-200'
                                        }`}>
                                        <Crown className="w-3 h-3 fill-current" />
                                        {subscription.plan} Member
                                    </span>
                                )}
                            </h1>
                        </div>
                        <p className="flex items-center justify-center md:justify-start gap-2 text-gray-600 font-medium">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            {user.farmLocation || t("profile.locationNotSet")}
                        </p>
                        <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-gray-500 font-bold pt-2">
                            <span className="flex items-center gap-1 text-yellow-500">
                                <Star className="w-4 h-4 fill-current" /> 4.8 {t("profile.rating")}
                            </span>
                            <span>•</span>
                            <span>{t("profile.memberSince")} {new Date(user.createdAt || Date.now()).getFullYear()}</span>
                        </div>
                    </div>

                    <Link href="/dashboard/settings" className="mx-auto md:mx-0 px-6 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-all shadow-lg shadow-gray-900/20 active:scale-95 flex items-center gap-2">
                        <PenSquare className="w-4 h-4" /> {t("profile.edit")}
                    </Link>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">

                {/* Left Column: Details */}
                <div className="md:col-span-2 space-y-8">

                    {/* 2. Farm Overview */}
                    <section className="bg-white rounded-3xl p-6 border border-gray-100 shadow-lg shadow-gray-100/50">
                        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                            <span className="p-2 bg-green-100 text-green-600 rounded-lg"><Sprout className="w-5 h-5" /></span>
                            {t("profile.farmOverview")}
                        </h2>
                        <div className="grid sm:grid-cols-3 gap-4">
                            <div className="p-4 bg-gray-50 rounded-2xl border-l-4 border-green-500">
                                <span className="text-xs font-bold text-gray-400 uppercase">{t("profile.farmType")}</span>
                                <p className="font-bold text-gray-800 mt-1">{t("profile.farmType.individual")}</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-2xl border-l-4 border-yellow-500">
                                <span className="text-xs font-bold text-gray-400 uppercase">{t("profile.mainCrops")}</span>
                                <p className="font-bold text-gray-800 mt-1">{user.crops?.join(", ") || t("profile.noneListed")}</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-2xl border-l-4 border-blue-500">
                                <span className="text-xs font-bold text-gray-400 uppercase">{t("profile.size")}</span>
                                <p className="font-bold text-gray-800 mt-1">{user.farmSize || "5.0"} {t("profile.acres")}</p>
                            </div>
                        </div>
                        <div className="mt-4 grid sm:grid-cols-2 gap-4">
                            <div className="p-4 bg-gray-50 rounded-2xl flex items-center gap-3">
                                <Truck className="w-5 h-5 text-gray-400" />
                                <div>
                                    <span className="text-xs font-bold text-gray-400 uppercase block">{t("profile.deliveryRadius")}</span>
                                    <span className="font-bold text-gray-800">{t("profile.upto50")}</span>
                                </div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-2xl flex items-center gap-3">
                                <MapPin className="w-5 h-5 text-gray-400" />
                                <div>
                                    <span className="text-xs font-bold text-gray-400 uppercase block">{t("profile.nearestMandi")}</span>
                                    <span className="font-bold text-gray-800">Honeypur APMC</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 3. Active Listings Banner */}
                    <button
                        onClick={() => setIsListingsModalOpen(true)}
                        className="w-full bg-linear-to-r from-green-600 to-emerald-600 rounded-3xl p-6 text-white text-left shadow-lg hover:shadow-xl transition-all group relative overflow-hidden"
                    >
                        <div className="relative z-10 flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-black mb-1">{t("profile.activeListings")}</h3>
                                <p className="text-green-100 font-medium">{t("profile.activeListingsDesc", { count: activeListings.length })}</p>
                            </div>
                            <div className="p-4 bg-white/20 backdrop-blur-sm rounded-full group-hover:bg-white group-hover:text-green-600 transition-colors">
                                <ArrowRight className="w-6 h-6" />
                            </div>
                        </div>
                        <Leaf className="absolute -bottom-4 -right-4 w-32 h-32 text-white/10 rotate-12" />
                    </button>

                    {/* 4. Earnings Banner */}
                    <button
                        onClick={() => setIsEarningsModalOpen(true)}
                        className="w-full bg-linear-to-r from-orange-500 to-amber-500 rounded-3xl p-6 text-white text-left shadow-lg hover:shadow-xl transition-all group relative overflow-hidden"
                    >
                        <div className="relative z-10 flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-black mb-1">{t("profile.earnings")}</h3>
                                <p className="text-orange-100 font-medium">{t("profile.totalRevenue")}: ₹ 12.5 Lakhs</p>
                            </div>
                            <div className="p-4 bg-white/20 backdrop-blur-sm rounded-full group-hover:bg-white group-hover:text-amber-600 transition-colors">
                                <Wallet className="w-6 h-6" />
                            </div>
                        </div>
                        <div className="absolute -bottom-4 -right-4 w-32 h-32 text-white/10 rotate-12 font-black text-9xl flex items-center justify-center">₹</div>
                    </button>

                    {/* 4. Ratings & Reviews */}
                    <section className="bg-white rounded-3xl p-6 border border-gray-100 shadow-lg shadow-gray-100/50">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3">
                                <span className="p-2 bg-yellow-100 text-yellow-600 rounded-lg"><Star className="w-5 h-5" /></span>
                                {t("profile.ratingsReviews")}
                            </h2>
                            <div className="text-right">
                                <span className="text-2xl font-black text-gray-900">4.8</span>
                                <span className="text-xs text-gray-500 font-bold block">142 {t("profile.reviews")}</span>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {[1, 2, 3].map((_, i) => (
                                <div key={i} className="pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold text-xs text-gray-600">A</div>
                                            <span className="font-bold text-sm text-gray-800">Ankit Sharma</span>
                                        </div>
                                        <span className="text-xs text-gray-400 font-bold">2 days ago</span>
                                    </div>
                                    <div className="flex text-yellow-400 mb-2">
                                        {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-current" />)}
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed">Good quality wheat, delivered on time. Very professional behavior. Will buy again.</p>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-6 py-3 text-green-600 font-bold text-sm hover:bg-green-50 rounded-xl transition-colors">
                            {t("profile.viewAllReviews")}
                        </button>
                    </section>
                </div>

                {/* Right Column: Trust Stats */}
                <div className="space-y-8">

                    {/* 5. Trust Indicators */}
                    <section className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl shadow-gray-200/50">
                        <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-purple-600" />
                            {t("profile.performance")}
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-500 font-bold">{t("profile.totalOrders")}</span>
                                    <span className="text-gray-900 font-black">125+</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2">
                                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-500 font-bold">{t("profile.onTimeDelivery")}</span>
                                    <span className="text-gray-900 font-black">98%</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2">
                                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '98%' }}></div>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-500 font-bold">{t("profile.responseTime")}</span>
                                    <span className="text-gray-900 font-black">~1 hr</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2">
                                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 p-4 bg-blue-50 rounded-xl flex gap-3 items-start">
                            <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                            <p className="text-xs text-blue-800 font-medium leading-relaxed">
                                {t("profile.verifiedDesc")}
                            </p>
                        </div>
                    </section>

                </div>
            </div>

            {/* Active Listings Modal */}
            {isListingsModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-3xl p-6 md:p-8 shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-2xl font-black text-gray-900">{t("profile.activeListings")}</h3>
                            <button
                                onClick={() => setIsListingsModalOpen(false)}
                                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            {isLoadingListings ? (
                                <div className="col-span-2 text-center py-8 text-gray-500">Loading listings...</div>
                            ) : activeListings.length === 0 ? (
                                <div className="col-span-2 text-center py-8 text-gray-500">No active listings found.</div>
                            ) : (
                                activeListings.map((item) => (
                                    <div key={item._id} className="p-4 border border-gray-200 rounded-2xl flex items-center gap-4 hover:border-green-300 hover:bg-green-50/50 transition-all cursor-pointer group">
                                        <div className="w-16 h-16 bg-white rounded-xl shadow-sm text-3xl flex items-center justify-center border border-gray-100 overflow-hidden group-hover:scale-110 transition-transform">
                                            {item.images && item.images.length > 0 ? (
                                                <img src={item.images[0]} alt={item.commodity} className="w-full h-full object-cover" />
                                            ) : (
                                                <span>🌾</span>
                                            )}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">{item.commodity} <span className="text-xs font-normal text-gray-500">({item.variety})</span></h4>
                                            <p className="text-green-600 font-black">₹{item.pricePerUnit}/{item.unit}</p>
                                            <p className="text-xs text-gray-400 font-bold mt-1 flex items-center gap-1">
                                                <Clock className="w-3 h-3" /> {new Date(item.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="mt-8 flex justify-end">
                            <button
                                onClick={() => setIsListingsModalOpen(false)}
                                className="px-6 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-colors"
                            >
                                {t("profile.close")}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Earnings Modal */}
            {isEarningsModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-3xl p-6 md:p-8 shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-2xl font-black text-gray-900">{t("profile.earningsOverview")}</h3>
                            <button
                                onClick={() => setIsEarningsModalOpen(false)}
                                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4 mb-8">
                            <div className="p-6 bg-green-50 rounded-2xl border border-green-100">
                                <span className="text-sm font-bold text-gray-500 uppercase block mb-1">{t("profile.totalRevenue")}</span>
                                <span className="text-3xl font-black text-green-700">₹ 12,50,000</span>
                            </div>
                            <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
                                <span className="text-sm font-bold text-gray-500 uppercase block mb-1">{t("profile.thisMonth")}</span>
                                <span className="text-3xl font-black text-blue-700">₹ 85,000</span>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-bold text-gray-900 mb-4">{t("profile.recentTransactions")}</h4>
                            <div className="space-y-4">
                                {[
                                    { id: 1, date: "12 Jan 2026", buyer: "Ramesh Trading Co.", amount: "+ ₹ 45,000", status: "Completed" },
                                    { id: 2, date: "08 Jan 2026", buyer: "Fresh Foods Ltd", amount: "+ ₹ 22,500", status: "Completed" },
                                    { id: 3, date: "02 Jan 2026", buyer: "Local Mandi Agent", amount: "+ ₹ 18,000", status: "Completed" },
                                ].map((tx) => (
                                    <div key={tx.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-white rounded-lg shadow-sm text-green-600">
                                                <TrendingUp className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-gray-900">{tx.buyer}</h5>
                                                <p className="text-xs text-gray-500 font-bold">{tx.date}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="block font-black text-gray-900">{tx.amount}</span>
                                            <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">{tx.status}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8 flex justify-end">
                            <button
                                onClick={() => setIsEarningsModalOpen(false)}
                                className="px-6 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-colors"
                            >
                                {t("profile.close")}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
