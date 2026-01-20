"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Loader2 } from "lucide-react";
import CustomSelect from "@/components/CustomSelect";
import { mandiService } from "@/services/mandiService";
import { useLanguage } from "@/context/LanguageContext";

export default function BuyerSignupPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const [isLoading, setIsLoading] = useState(false);

    // Form inputs
    const [name, setName] = useState("");
    const [mobileNumber, setMobileNumber] = useState(""); // Used as identifier
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");
    const [buyerType, setBuyerType] = useState("");

    // Location State
    const [selectedState, setSelectedState] = useState("");
    const [selectedDistrict, setSelectedDistrict] = useState("");

    // Dynamic Filter Options
    const [filterOptions, setFilterOptions] = useState({
        states: [] as string[],
        districts: [] as string[],
        mandis: [] as string[]
    });

    // Flow triggers
    const [isOtpSent, setIsOtpSent] = useState(false);
    const [isOtpVerified, setIsOtpVerified] = useState(false);

    // Initial Filter Load & Update on Selection
    useEffect(() => {
        const loadFilters = async () => {
            try {
                // Pass current selections to get valid cascading options
                const filters: any = {};
                if (selectedState && selectedState !== "All") filters.state = selectedState;
                if (selectedDistrict && selectedDistrict !== "All") filters.district = selectedDistrict;

                const data = await mandiService.getFilterOptions(filters);
                if (data && data.filters) {
                    setFilterOptions(prev => ({
                        states: (prev.states.length > 0 && selectedState)
                            ? prev.states
                            : data.filters.states.filter((s: string) => s !== "All"),
                        districts: data.filters.districts.filter((d: string) => d !== "All"),
                        mandis: data.filters.mandis // Not used but kept for type safety
                    }));
                }
            } catch (err) {
                console.error("Failed to load location filters", err);
            }
        };
        loadFilters();
    }, [selectedState, selectedDistrict]);

    // API Base URL
    const API_URL = "http://127.0.0.1:5000/api/auth";

    const handleSendOtp = async () => {
        if (!mobileNumber || mobileNumber.length !== 10) {
            toast.error("Please enter a valid 10-digit mobile number");
            return;
        }

        setIsLoading(true);
        try {
            await axios.post(`${API_URL}/send-otp`, { mobileNumber });
            setIsOtpSent(true);
            toast.success("OTP sent successfully!");
        } catch (error: any) {
            console.error(error);
            toast.error(error.response?.data?.message || "Failed to send OTP. Try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        if (!otp) {
            toast.error("Please enter the OTP");
            return;
        }

        setIsLoading(true);
        try {
            await axios.post(`${API_URL}/verify-otp`, { mobileNumber, otp });
            setIsOtpVerified(true);
            toast.success("OTP Verified Successfully!");
        } catch (error: any) {
            console.error(error);
            toast.error("Invalid OTP or Expired.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleBuyerSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!isOtpVerified) {
            toast.error("Please verify your mobile number first.");
            return;
        }

        if (!name || !password || !buyerType || !selectedState || !selectedDistrict) {
            toast.error("Please fill all required fields.");
            return;
        }

        setIsLoading(true);

        const payload = {
            name,
            role: "buyer",
            mobileNumber,
            email, // Optional, can be empty
            password,
            companyName: buyerType, // Mapping buyer type to company field
            location: {
                state: selectedState,
                district: selectedDistrict
            },
        };

        try {
            const response = await axios.post(`${API_URL}/register`, payload);
            console.log("Registration Success:", response.data);

            if (response.data.token) {
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("user", JSON.stringify(response.data.user));
            }

            toast.success("Registration Successful!");

            // Redirect to dashboard
            setTimeout(() => {
                router.push("/dashboard/buyer");
            }, 1000);

        } catch (error: any) {
            console.error("Registration Error:", error);
            toast.error(error.response?.data?.message || "Registration failed. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 pt-20 font-sans text-gray-900">
            <Toaster position="top-center" reverseOrder={false} />
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[10%] left-[0%] w-[400px] h-[400px] bg-indigo-100/30 rounded-full blur-[80px]" />
            </div>

            {/* Back Button */}
            <button
                onClick={() => router.push('/')}
                className="absolute top-24 left-4 z-20 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-gray-100 text-gray-600 hover:text-blue-700 transition-all"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            </button>

            <div className="relative z-10 w-full max-w-lg bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

                {/* Header */}
                <div className="px-8 pt-8 pb-4 text-center">
                    <Link href="/" className="inline-block mb-4 hover:opacity-80 transition-opacity">
                        <div className="w-16 h-16 mx-auto bg-blue-50 rounded-full flex items-center justify-center shadow-inner">
                            <Image
                                src="/logo.png"
                                alt="SmartFasal Logo"
                                width={48}
                                height={48}
                                className="object-contain"
                            />
                        </div>
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">{t("reg.buyerTitle")}</h1>
                    <p className="text-gray-500 text-sm">{t("reg.joinBuy")}</p>
                </div>

                <div className="px-8 pb-8">
                    <form onSubmit={handleBuyerSubmit} className="space-y-5 animate-slide-up">

                        {/* 1. Personal Details */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">{t("reg.fullName")}</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium placeholder:text-gray-400"
                                required
                            />
                        </div>

                        {/* Mobile & OTP Section */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">{t("auth.mobileLabel")}</label>
                            <div className="relative flex items-center mb-2">
                                <span className="absolute left-4 text-gray-700 font-bold text-base">+91</span>
                                <div className="absolute left-12 h-5 w-px bg-gray-300"></div>
                                <input
                                    type="tel"
                                    value={mobileNumber}
                                    onChange={(e) => {
                                        const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                                        setMobileNumber(val);
                                    }}
                                    disabled={isOtpVerified}
                                    placeholder="10-digit mobile number"
                                    className="w-full pl-14 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium placeholder:text-gray-400 disabled:bg-gray-100 disabled:text-gray-500"
                                    required
                                />
                            </div>

                            {!isOtpSent && !isOtpVerified && (
                                <button
                                    type="button"
                                    onClick={handleSendOtp}
                                    disabled={isLoading || mobileNumber.length !== 10}
                                    className="w-full py-2 bg-blue-50 text-blue-700 font-bold rounded-lg hover:bg-blue-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                                >
                                    {isLoading ? t("auth.processing") : t("auth.getOtp")}
                                </button>
                            )}
                        </div>

                        {/* OTP Input */}
                        {isOtpSent && !isOtpVerified && (
                            <div className="animate-fade-in">
                                <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">{t("auth.enterOtp")}</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        placeholder="Enter OTP"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-center tracking-widest"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleVerifyOtp}
                                        disabled={isLoading}
                                        className="px-6 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-70 whitespace-nowrap"
                                    >
                                        {isLoading ? "..." : t("reg.verify")}
                                    </button>
                                </div>
                            </div>
                        )}

                        {isOtpVerified && (
                            <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 animate-fade-in">
                                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                {t("reg.mobileVerified")}
                            </div>
                        )}

                        {/* Email (Optional) */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">{t("contact.email")} (Optional)</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter email address"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium placeholder:text-gray-400"
                            />
                        </div>


                        {/* 3. Password Field */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">{t("reg.createPass")}</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create a strong password"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium placeholder:text-gray-400"
                                required
                            />
                        </div>

                        {/* Buyer Details */}
                        <div>
<<<<<<< HEAD
                            <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">{t("reg.buyerType")}</label>
                            <select
=======
                            <div className="mb-1.5 ml-1">
                                {/* Label handled by CustomSelect or outer div if needed, but CustomSelect has its own label prop */}
                            </div>
                            <CustomSelect
                                label="Buyer Type"
                                placeholder="Select Buyer Type"
                                options={["Trader", "Wholesaler", "Retailer", "Processor"]}
>>>>>>> e2d5dcd9781a692709aec993e3b12777fd15b8a4
                                value={buyerType}
                                onChange={(val) => setBuyerType(val)}
                                color="blue"
                            />
                        </div>

                        {/* Location */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">{t("reg.location")}</label>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="col-span-2">
                                    <CustomSelect
                                        label={t("reg.state")}
                                        placeholder="Select State"
                                        options={filterOptions.states}
                                        value={selectedState}
                                        onChange={(val) => {
                                            setSelectedState(val);
                                            setSelectedDistrict("");
                                        }}
                                        searchable
                                        color="blue"
                                        modal={true}
                                    />
                                </div>

                                <div className="col-span-2">
                                    <CustomSelect
                                        label={t("reg.district") + " / City"}
                                        placeholder="City / District"
                                        options={filterOptions.districts}
                                        value={selectedDistrict}
                                        onChange={(val) => setSelectedDistrict(val)}
                                        searchable
                                        color="blue"
                                        modal={true}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading || !isOtpVerified}
                            className="w-full py-3.5 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-200 transform transition-all active:scale-[0.98] mt-4 flex items-center justify-center disabled:opacity-70 disabled:grayscale disabled:cursor-not-allowed"
                        >
                            {isLoading ? t("auth.processing") : t("reg.signUpBuyer")}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-gray-500 font-medium text-sm">
                            {t("auth.alreadyAccount")}{" "}
                            <Link href="/login" className="text-blue-700 font-bold hover:underline transition-all">
                                {t("auth.logIn")}
                            </Link>
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}
