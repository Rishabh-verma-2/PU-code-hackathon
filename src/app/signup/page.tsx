"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { LOCATION_DATA } from "../../data/locations";

export default function SignupPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [locationLoading, setLocationLoading] = useState(false);
    const [role, setRole] = useState<"farmer" | "buyer" | null>(null);

    // --- Farmer State ---
    const [name, setName] = useState("");
    const [mobileNumber, setMobileNumber] = useState("");
    const [selectedState, setSelectedState] = useState("");
    const [selectedDistrict, setSelectedDistrict] = useState("");
    const [selectedMandi, setSelectedMandi] = useState("");

    // --- Buyer State ---
    const [buyerName, setBuyerName] = useState("");
    const [buyerContact, setBuyerContact] = useState("");
    const [buyerType, setBuyerType] = useState("");
    const [buyerState, setBuyerState] = useState("");
    const [buyerDistrict, setBuyerDistrict] = useState("");
    const [buyerStep, setBuyerStep] = useState<"details" | "otp">("details");
    const [buyerOtp, setBuyerOtp] = useState("");

    const handleUseCurrentLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }

        setLocationLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                // Mocking reverse geocoding for demo
                setTimeout(() => {
                    setSelectedState("Maharashtra");
                    setSelectedDistrict("Pune");
                    setSelectedMandi("Pune Mandi");
                    setLocationLoading(false);
                    console.log(`Location detected: ${latitude}, ${longitude}`);
                }, 1500);
            },
            (error) => {
                console.error(error);
                alert("Unable to retrieve your location. Please enter manually.");
                setLocationLoading(false);
            }
        );
    };

    const handleFarmerSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsLoading(false);
        console.log("Farmer Signup Data:", {
            role: 'farmer',
            name,
            mobileNumber,
            location: { state: selectedState, district: selectedDistrict, mandi: selectedMandi }
        });
        router.push("/dashboard");
    };

    const handleBuyerSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        if (buyerStep === "details") {
            // Simulate sending OTP
            await new Promise((resolve) => setTimeout(resolve, 1000));
            setBuyerStep("otp");
            setIsLoading(false);
        } else {
            // Verify OTP and Login
            await new Promise((resolve) => setTimeout(resolve, 1500));
            console.log("Buyer Signup Data:", {
                role: 'buyer',
                name: buyerName,
                contact: buyerContact,
                type: buyerType,
                location: { state: buyerState, district: buyerDistrict }
            });
            setIsLoading(false);
            router.push("/dashboard");
        }
    };

    // Helper for location lists
    const getDistricts = (state: string) => state ? Object.keys(LOCATION_DATA[state] || {}) : [];
    const getMandis = (state: string, district: string) => (state && district) ? (LOCATION_DATA[state]?.[district] || []) : [];

    // Calculated lists
    const farmerDistricts = getDistricts(selectedState);
    const farmerMandis = getMandis(selectedState, selectedDistrict);

    const buyerDistricts = getDistricts(buyerState);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 pt-24 font-sans text-gray-900">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-green-200/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[10%] left-[0%] w-[400px] h-[400px] bg-emerald-100/30 rounded-full blur-[80px]" />
            </div>

            {/* Back Button */}
            <button
                onClick={() => role ? setRole(null) : router.push('/')}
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
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">
                        {role === 'farmer' ? "Farmer Registration" : role === 'buyer' ? "Buyer Registration" : "Create Account"}
                    </h1>
                    <p className="text-gray-500 text-sm">
                        {role ? "Fill in your details to get started" : "Join SmartFasal for better crop prices"}
                    </p>
                </div>

                <div className="px-8 pb-8">
                    {!role ? (
                        // --- Role Selection Screen ---
                        <div className="space-y-4 animate-fade-in">
                            <button
                                onClick={() => setRole("farmer")}
                                className="w-full p-4 border-2 border-green-100 rounded-xl hover:border-green-600 hover:bg-green-50 transition-all group flex items-center gap-4 text-left"
                            >
                                <div className="w-12 h-12 bg-green-100 text-2xl flex items-center justify-center rounded-full group-hover:bg-green-600 group-hover:text-white transition-colors">
                                    👨‍🌾
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">Join as Farmer</h3>
                                    <p className="text-gray-500 text-sm">Sell crops & check prices</p>
                                </div>
                            </button>

                            <button
                                onClick={() => setRole("buyer")}
                                className="w-full p-4 border-2 border-blue-100 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition-all group flex items-center gap-4 text-left"
                            >
                                <div className="w-12 h-12 bg-blue-100 text-2xl flex items-center justify-center rounded-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    🛒
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">Join as Buyer</h3>
                                    <p className="text-gray-500 text-sm">Buy fresh produce directly</p>
                                </div>
                            </button>
                        </div>
                    ) : role === 'farmer' ? (
                        // --- Farmer Form (Existing Logic) ---
                        <form onSubmit={handleFarmerSubmit} className="space-y-5 animate-slide-up">
                            {/* Farmer Name */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your full name"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all font-medium placeholder:text-gray-400"
                                    required
                                />
                            </div>

                            {/* Mobile Number */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Mobile Number</label>
                                <div className="relative flex items-center">
                                    <span className="absolute left-4 text-green-700 font-bold text-base">+91</span>
                                    <div className="absolute left-[3rem] h-5 w-px bg-gray-300"></div>
                                    <input
                                        type="tel"
                                        value={mobileNumber}
                                        onChange={(e) => {
                                            const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                                            setMobileNumber(val);
                                        }}
                                        placeholder="10-digit mobile number"
                                        className="w-full pl-14 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all font-medium placeholder:text-gray-400"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Location Section */}
                            <div className="pt-2">
                                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Your Location</label>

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
                                                Detecting Location...
                                            </>
                                        ) : (
                                            <>
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                                Use Current Location
                                            </>
                                        )}
                                    </button>

                                    <div className="relative flex items-center py-1">
                                        <div className="flex-grow border-t border-gray-200"></div>
                                        <span className="flex-shrink-0 mx-4 text-gray-400 text-xs font-semibold uppercase">Or Select Manually</span>
                                        <div className="flex-grow border-t border-gray-200"></div>
                                    </div>

                                    {/* Manual Dropdowns */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <select
                                            value={selectedState}
                                            onChange={(e) => {
                                                setSelectedState(e.target.value);
                                                setSelectedDistrict("");
                                                setSelectedMandi("");
                                            }}
                                            className="w-full px-3 py-2.5 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                                            required
                                        >
                                            <option value="" disabled>Select State</option>
                                            {Object.keys(LOCATION_DATA).map((state) => (
                                                <option key={state} value={state}>{state}</option>
                                            ))}
                                        </select>

                                        <select
                                            value={selectedDistrict}
                                            onChange={(e) => {
                                                setSelectedDistrict(e.target.value);
                                                setSelectedMandi("");
                                            }}
                                            disabled={!selectedState}
                                            className="w-full px-3 py-2.5 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 disabled:bg-gray-100 disabled:text-gray-400"
                                            required
                                        >
                                            <option value="" disabled>District</option>
                                            {farmerDistricts.map((district) => (
                                                <option key={district} value={district}>{district}</option>
                                            ))}
                                        </select>

                                        <select
                                            value={selectedMandi}
                                            onChange={(e) => setSelectedMandi(e.target.value)}
                                            disabled={!selectedDistrict}
                                            className="w-full col-span-2 px-3 py-2.5 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 disabled:bg-gray-100 disabled:text-gray-400"
                                            required
                                        >
                                            <option value="" disabled>Select Mandi</option>
                                            {farmerMandis.map((mandi) => (
                                                <option key={mandi} value={mandi}>{mandi}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-3.5 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-green-200 transform transition-all active:scale-[0.98] mt-4 flex items-center justify-center"
                            >
                                {isLoading ? "Creating Account..." : "Sign Up as Farmer"}
                            </button>
                        </form>
                    ) : (
                        // --- Buyer Form (New Logic) ---
                        <form onSubmit={handleBuyerSubmit} className="space-y-5 animate-slide-up">
                            {buyerStep === "details" ? (
                                <>
                                    {/* Buyer Name */}
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Full Name</label>
                                        <input
                                            type="text"
                                            value={buyerName}
                                            onChange={(e) => setBuyerName(e.target.value)}
                                            placeholder="Enter your full name"
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium placeholder:text-gray-400"
                                            required
                                        />
                                    </div>

                                    {/* Mobile/Email */}
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Mobile Number / Email</label>
                                        <input
                                            type="text"
                                            value={buyerContact}
                                            onChange={(e) => setBuyerContact(e.target.value)}
                                            placeholder="Mobile Number or Email"
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium placeholder:text-gray-400"
                                            required
                                        />
                                    </div>

                                    {/* Buyer Type */}
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Buyer Type</label>
                                        <select
                                            value={buyerType}
                                            onChange={(e) => setBuyerType(e.target.value)}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                                            required
                                        >
                                            <option value="" disabled>Select Buyer Type</option>
                                            <option value="Trader">Trader</option>
                                            <option value="Wholesaler">Wholesaler</option>
                                            <option value="Retailer">Retailer</option>
                                            <option value="Processor">Processor</option>
                                        </select>
                                    </div>

                                    {/* Buyer Location */}
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Location</label>
                                        <div className="grid grid-cols-2 gap-3">
                                            <select
                                                value={buyerState}
                                                onChange={(e) => {
                                                    setBuyerState(e.target.value);
                                                    setBuyerDistrict("");
                                                }}
                                                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                                                required
                                            >
                                                <option value="" disabled>Select State</option>
                                                {Object.keys(LOCATION_DATA).map((state) => (
                                                    <option key={state} value={state}>{state}</option>
                                                ))}
                                            </select>

                                            <select
                                                value={buyerDistrict}
                                                onChange={(e) => setBuyerDistrict(e.target.value)}
                                                disabled={!buyerState}
                                                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:bg-gray-100 disabled:text-gray-400 transition-all"
                                                required
                                            >
                                                <option value="" disabled>City / District</option>
                                                {buyerDistricts.map((district) => (
                                                    <option key={district} value={district}>{district}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-200 transform transition-all active:scale-[0.98] mt-4 flex items-center justify-center"
                                    >
                                        {isLoading ? "Sending OTP..." : "Continue"}
                                    </button>
                                </>
                            ) : (
                                // --- Buyer OTP Step ---
                                <div className="space-y-5 animate-slide-up">
                                    <div className="text-center mb-6">
                                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <span className="text-3xl">🔐</span>
                                        </div>
                                        <h3 className="font-bold text-xl text-gray-900">Verify OTP</h3>
                                        <p className="text-gray-500 text-sm mt-1">Enter code sent to {buyerContact}</p>
                                    </div>

                                    <div>
                                        <input
                                            type="text"
                                            value={buyerOtp}
                                            onChange={(e) => setBuyerOtp(e.target.value)}
                                            placeholder="• • • • • •"
                                            maxLength={6}
                                            className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-center text-2xl tracking-widest placeholder:text-gray-300"
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-200 transform transition-all active:scale-[0.98] mt-4 flex items-center justify-center"
                                    >
                                        {isLoading ? "Verifying..." : "Verify & Sign Up"}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setBuyerStep("details")}
                                        className="w-full py-2 text-gray-500 font-medium hover:text-gray-800 transition-colors"
                                    >
                                        Back to details
                                    </button>
                                </div>
                            )}
                        </form>
                    )}

                    <div className="mt-6 text-center">
                        <p className="text-gray-500 font-medium text-sm">
                            Already have an account?{" "}
                            <Link href="/login" className="text-green-700 font-bold hover:underline transition-all">
                                Log In
                            </Link>
                        </p>
                    </div>
                </div>

            </div>

            <div className="absolute bottom-6 text-center">
                <p className="text-gray-400 text-xs font-medium">Safe & Secure • SmartFasal</p>
            </div>
        </div>
    );
}
