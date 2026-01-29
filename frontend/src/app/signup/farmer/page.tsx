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

export default function FarmerSignupPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const [isLoading, setIsLoading] = useState(false);
    const [locationLoading, setLocationLoading] = useState(false);

    // Form State
    const [name, setName] = useState("");
    const [mobileNumber, setMobileNumber] = useState("");
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");

    // Location State
    const [selectedState, setSelectedState] = useState("");
    const [selectedDistrict, setSelectedDistrict] = useState("");
    const [selectedMandi, setSelectedMandi] = useState("");

    // Dynamic Filter Options
    const [filterOptions, setFilterOptions] = useState({
        states: [] as string[],
        districts: [] as string[],
        mandis: [] as string[]
    });

    // Flow State
    const [isOtpSent, setIsOtpSent] = useState(false);
    const [isOtpVerified, setIsOtpVerified] = useState(false);

    // API Base URL
    const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/auth`;

    // Initial Filter Load & Update on Selection
    useEffect(() => {
        const loadFilters = async () => {
            try {
                // Pass current selections to get valid cascading options
                const filters: any = {};
                if (selectedState && selectedState !== "All") filters.state = selectedState;
                if (selectedDistrict && selectedDistrict !== "All") filters.district = selectedDistrict;
                if (selectedMandi && selectedMandi !== "All") filters.mandi = selectedMandi;

                const data = await mandiService.getFilterOptions(filters);
                if (data && data.filters) {
                    setFilterOptions(prev => ({
                        states: (prev.states.length > 0 && selectedState)
                            ? prev.states
                            : data.filters.states.filter((s: string) => s !== "All"),
                        districts: data.filters.districts.filter((d: string) => d !== "All"),
                        mandis: data.filters.mandis.filter((m: string) => m !== "All")
                    }));
                }
            } catch (err) {
                console.error("Failed to load location filters", err);
            }
        };
        loadFilters();
    }, [selectedState, selectedDistrict, selectedMandi]);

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
        } catch (error) {
            console.error(error);
            toast.error("Failed to send OTP. Please try again.");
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
        } catch (error) {
            console.error(error);
            toast.error("Invalid OTP or Expired.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleUseCurrentLocation = () => {
        if (!navigator.geolocation) {
            toast.error("Geolocation is not supported by your browser");
            return;
        }

        setLocationLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                // Mocking reverse geocoding for demo
                setTimeout(() => {
                    setSelectedState("Maharashtra");
                    // We assume Pune and Pune Mandi exist in the DB for this mock to work perfectly
                    // Ideally we'd trigger the cascade.
                    setLocationLoading(false);
                    toast.success("Location detected: Maharashtra");
                }, 1500);
            },
            (error) => {
                console.error(error);
                toast.error("Unable to retrieve your location. Please enter manually.");
                setLocationLoading(false);
            }
        );
    };

    const handleFarmerSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!isOtpVerified) {
            toast.error("Please verify your mobile number first.");
            return;
        }

        if (!name || !password || !selectedState || !selectedDistrict || !selectedMandi) {
            toast.error("Please fill all required fields.");
            return;
        }

        setIsLoading(true);

        const payload = {
            name,
            role: "farmer",
            mobileNumber,
            password,
            farmLocation: `${selectedMandi}, ${selectedDistrict}, ${selectedState}`,
            location: {
                state: selectedState,
                district: selectedDistrict,
                mandi: selectedMandi
            },
            crops: []
        };

        try {
            const response = await axios.post(`${API_URL}/register`, payload);
            console.log("Registration Success:", response.data);

            if (response.data.token) {
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("user", JSON.stringify(response.data.user));
            }

            toast.success("Registration Successful!");
            router.push("/dashboard");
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
                <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-green-200/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[10%] left-[0%] w-[400px] h-[400px] bg-emerald-100/30 rounded-full blur-[80px]" />
            </div>

            {/* Back Button */}
            <button
                onClick={() => router.push('/')}
                className="absolute top-24 left-4 z-20 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-gray-100 text-gray-600 hover:text-green-700 transition-all"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            </button>

            <div className="relative z-10 w-full max-w-lg bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

                {/* Header */}
                <div className="px-8 pt-8 pb-4 text-center">
                    <Link href="/" className="inline-block mb-4 hover:opacity-80 transition-opacity">
                        <div className="w-16 h-16 mx-auto bg-green-50 rounded-full flex items-center justify-center shadow-inner">
                            <Image
                                src="/logo.png"
                                alt="SmartFasal Logo"
                                width={48}
                                height={48}
                                className="object-contain"
                            />
                        </div>
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">{t("reg.farmerTitle")}</h1>
                    <p className="text-gray-500 text-sm">{t("reg.joinSell")}</p>
                </div>

                <div className="px-8 pb-8">
                    <form onSubmit={handleFarmerSubmit} className="space-y-5 animate-slide-up">

                        {/* 1. Personal Details */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">{t("reg.fullName")}</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all font-medium placeholder:text-gray-400"
                                required
                            />
                        </div>

                        {/* 2. Mobile & OTP Section */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">{t("auth.mobileLabel")}</label>
                            <div className="relative flex items-center mb-2">
                                <span className="absolute left-4 text-green-700 font-bold text-base">+91</span>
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
                                    className="w-full pl-14 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all font-medium placeholder:text-gray-400 disabled:bg-gray-100 disabled:text-gray-500"
                                    required
                                />
                            </div>

                            {!isOtpSent && !isOtpVerified && (
                                <button
                                    type="button"
                                    onClick={handleSendOtp}
                                    disabled={isLoading || mobileNumber.length !== 10}
                                    className="w-full py-2 bg-green-100 text-green-700 font-bold rounded-lg hover:bg-green-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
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
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all font-medium text-center tracking-widest"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleVerifyOtp}
                                        disabled={isLoading}
                                        className="px-6 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-colors disabled:opacity-70 whitespace-nowrap"
                                    >
                                        {isLoading ? "..." : t("reg.verify")}
                                    </button>
                                </div>
                            </div>
                        )}

                        {isOtpVerified && (
                            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 animate-fade-in">
                                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                {t("reg.mobileVerified")}
                            </div>
                        )}

                        {/* 3. Password Field */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">{t("reg.createPass")}</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create a strong password"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all font-medium placeholder:text-gray-400"
                                required
                            />
                        </div>

                        {/* 4. Location Section */}
                        <div className="pt-2">
                            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">{t("reg.farmLocation")}</label>

                            <div className="space-y-3">
                                {/* Auto Detect */}
                                <button
                                    type="button"
                                    onClick={handleUseCurrentLocation}
                                    disabled={locationLoading}
                                    className="w-full py-2.5 px-4 bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all"
                                >
                                    {locationLoading ? (
                                        <>
                                            <svg className="animate-spin h-4 w-4 text-green-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            {t("reg.detecting")}
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                            {t("reg.useCurrent")}
                                        </>
                                    )}
                                </button>

                                <div className="relative flex items-center py-1">
                                    <div className="grow border-t border-gray-200"></div>
                                    <span className="shrink-0 mx-4 text-gray-400 text-xs font-semibold uppercase">{t("reg.orManual")}</span>
                                    <div className="grow border-t border-gray-200"></div>
                                </div>

                                {/* Manual Dropdowns - CustomSelect */}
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
                                                setSelectedMandi("");
                                            }}
                                            searchable
                                            color="green"
                                            modal={true}
                                        />
                                    </div>

                                    <CustomSelect
                                        label={t("reg.district")}
                                        placeholder="District"
                                        options={filterOptions.districts}
                                        value={selectedDistrict}
                                        onChange={(val) => {
                                            setSelectedDistrict(val);
                                            setSelectedMandi("");
                                        }}
                                        searchable
                                        color="green"
                                        modal={true}
                                    />

                                    <CustomSelect
                                        label={t("reg.mandi")}
                                        placeholder="Mandi"
                                        options={filterOptions.mandis}
                                        value={selectedMandi}
                                        onChange={(val) => setSelectedMandi(val)}
                                        searchable
                                        color="green"
                                        modal={true}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading || !isOtpVerified}
                            className="w-full py-3.5 bg-linear-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-green-200 transform transition-all active:scale-[0.98] mt-4 flex items-center justify-center disabled:opacity-70 disabled:grayscale disabled:cursor-not-allowed"
                        >
                            {isLoading ? t("auth.processing") : t("reg.signUpFarmer")}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-gray-500 font-medium text-sm">
                            {t("auth.alreadyAccount")}{" "}
                            <Link href="/login" className="text-green-700 font-bold hover:underline transition-all">
                                {t("auth.logIn")}
                            </Link>
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}
