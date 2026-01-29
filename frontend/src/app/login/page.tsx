"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Tractor, ShoppingCart } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function LoginPage() {
    // Force rebuild check
    const router = useRouter();
    const { t } = useLanguage();
    const [selectedRole, setSelectedRole] = useState<"farmer" | "buyer" | null>(null);
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState<"phone" | "otp">("phone");
    const [isLoading, setIsLoading] = useState(false);

    const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/auth`;

    const handleRoleSelect = (role: "farmer" | "buyer") => {
        setSelectedRole(role);
    };

    const handleBack = () => {
        if (step === "otp") {
            setStep("phone");
            setOtp("");
        } else {
            setSelectedRole(null);
            setPhone("");
        }
    };

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!phone || phone.length !== 10) {
            alert("Please enter a valid 10-digit mobile number");
            return;
        }

        setIsLoading(true);
        try {
            await axios.post(`${API_URL}/send-otp`, { mobileNumber: phone, isLogin: true, role: selectedRole });
            setStep("otp");
            toast.success("OTP sent successfully!");
        } catch (error: any) {
            console.error(error);
            if (error.response && error.response.status === 404) {
                toast.error("User not found. Please sign up first.");
            } else {
                toast.error("Failed to send OTP. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!otp) {
            alert("Please enter the OTP");
            return;
        }

        setIsLoading(true);
        try {
            const response = await axios.post(`${API_URL}/verify-otp`, { mobileNumber: phone, otp });

            console.log("Login Response:", response.data);

            if (response.data.isNewUser) {
                toast.error("User not found. Redirecting to signup...");
                // Redirect to the specific signup page based on selected role
                if (selectedRole === 'farmer') {
                    router.push("/signup/farmer");
                } else if (selectedRole === 'buyer') {
                    router.push("/signup/buyer");
                } else {
                    router.push("/signup");
                }
            } else if (response.data.token) {
                // Login Success
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("user", JSON.stringify(response.data.user));
                toast.success("Login Successful!");

                if (response.data.user.role === 'buyer') {
                    router.push("/dashboard/buyer");
                } else {
                    router.push("/dashboard");
                }
            } else {
                toast.error("Something went wrong. Please try again.");
            }

        } catch (error: any) {
            console.error(error);
            toast.error(error.response?.data?.message || "Invalid OTP or Expired.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Toaster position="top-center" reverseOrder={false} />
            {/* Navbar is provided by layout.tsx globally */}

            <div className="flex-1 flex items-center justify-center px-4 py-20">
                <button
                    onClick={selectedRole ? handleBack : () => router.push('/')}
                    className="absolute top-32 left-4 md:left-8 p-3 bg-white border border-gray-200 shadow-sm rounded-full hover:bg-gray-50 transition-all text-gray-600 z-10"
                    aria-label="Go back"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                </button>

                <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">

                    {/* Header */}
                    <div className="px-8 pt-8 pb-4 text-center">

                        <Link href="/" className="inline-block mb-4 hover:opacity-80 transition-opacity">
                            {/* Small Logo if needed */}
                        </Link>
                        <h1 className="text-2xl font-extrabold text-gray-900 mb-2 mt-2">
                            {selectedRole ? (selectedRole === 'farmer' ? t("auth.farmerLogin") : t("auth.buyerLogin")) : t("auth.welcomeBack")}
                        </h1>
                        <p className="text-gray-600 text-sm">
                            {selectedRole
                                ? t("auth.enterMobile")
                                : t("auth.roleSelect")}
                        </p>
                    </div>

                    <div className="p-8 pt-4">
                        {!selectedRole ? (
                            <div className="space-y-4">
                                <button
                                    onClick={() => handleRoleSelect("farmer")}
                                    className="w-full p-4 border-2 border-green-100 rounded-xl hover:border-green-600 hover:bg-green-50 transition-all group flex items-center gap-4 text-left"
                                >
                                    <div className="w-12 h-12 bg-green-100 text-2xl flex items-center justify-center rounded-full group-hover:bg-green-600 group-hover:text-white transition-colors">
                                        <Tractor className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-lg">{t("auth.contFarmer")}</h3>
                                        <p className="text-gray-500 text-sm">{t("auth.sellCrops")}</p>
                                    </div>
                                </button>

                                <button
                                    onClick={() => handleRoleSelect("buyer")}
                                    className="w-full p-4 border-2 border-blue-100 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition-all group flex items-center gap-4 text-left"
                                >
                                    <div className="w-12 h-12 bg-blue-100 text-2xl flex items-center justify-center rounded-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                        <ShoppingCart className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-lg">{t("auth.contBuyer")}</h3>
                                        <p className="text-gray-500 text-sm">{t("auth.buyProduce")}</p>
                                    </div>
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={step === 'phone' ? handleSendOtp : handleVerifyOtp} className="space-y-6 animate-fade-in">
                                {step === 'phone' ? (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">{t("auth.mobileLabel")}</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold">+91</span>
                                            <input
                                                type="tel"
                                                value={phone}
                                                onChange={(e) => {
                                                    const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                                                    setPhone(val);
                                                }}
                                                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                                                placeholder="98765 43210"
                                                required
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">{t("auth.enterOtp")}</label>
                                        <input
                                            type="text"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all text-center text-xl tracking-widest"
                                            placeholder="• • • • • •"
                                            required
                                            maxLength={6}
                                        />
                                        <p className="text-center text-sm text-gray-500 mt-2">
                                            OTP sent to +91 {phone} <button type="button" onClick={() => setStep('phone')} className="text-green-600 font-bold hover:underline">Edit</button>
                                        </p>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={isLoading || (step === 'phone' && phone.length !== 10)}
                                    className={`w-full py-3.5 rounded-lg text-white font-bold text-lg shadow-lg hover:-translate-y-0.5 transition-all ${selectedRole === 'farmer'
                                        ? "bg-green-600 hover:bg-green-700 shadow-green-200"
                                        : "bg-blue-600 hover:bg-blue-700 shadow-blue-200"
                                        } disabled:opacity-70 disabled:grayscale disabled:cursor-not-allowed`}
                                >
                                    {isLoading ? t("auth.processing") : (step === 'phone' ? t("auth.getOtp") : t("auth.verifyLogin"))}
                                </button>

                                <button
                                    type="button"
                                    onClick={handleBack}
                                    className="w-full py-2 text-gray-500 font-medium hover:text-gray-800 transition-colors"
                                >
                                    {t("auth.back")}
                                </button>
                            </form>
                        )}

                        <div className="mt-8 text-center">
                            <p className="text-sm text-gray-500">
                                {t("auth.noAccount")}{" "}
                                <Link href="/signup" className="text-green-600 font-bold hover:underline">
                                    {t("auth.signUp")}
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
