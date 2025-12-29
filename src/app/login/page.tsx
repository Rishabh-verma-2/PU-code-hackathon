"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
    const [selectedRole, setSelectedRole] = useState<"farmer" | "buyer" | null>(null);
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState<"phone" | "otp">("phone");

    const handleRoleSelect = (role: "farmer" | "buyer") => {
        setSelectedRole(role);
    };

    const handleBack = () => {
        if (step === "otp") {
            setStep("phone");
        } else {
            setSelectedRole(null);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (step === "phone") {
            // Simulate sending OTP
            setStep("otp");
        } else {
            // Navigate to dashboard based on role (Simulation)
            window.location.href = "/dashboard";
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Navbar is provided by layout.tsx globally */}


            <div className="flex-1 flex items-center justify-center px-4 py-20">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">

                    {/* Header */}
                    <div className="px-8 pt-8 pb-4 text-center">
                        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">
                            {selectedRole ? (selectedRole === 'farmer' ? 'Farmer Login' : 'Buyer Login') : 'Welcome Back'}
                        </h1>
                        <p className="text-gray-600 text-sm">
                            {selectedRole
                                ? "Enter your mobile number to continue"
                                : "Choose your role to proceed"}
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
                                        👨‍🌾
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-lg">Continue as Farmer</h3>
                                        <p className="text-gray-500 text-sm">Sell crops & check prices</p>
                                    </div>
                                </button>

                                <button
                                    onClick={() => handleRoleSelect("buyer")}
                                    className="w-full p-4 border-2 border-blue-100 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition-all group flex items-center gap-4 text-left"
                                >
                                    <div className="w-12 h-12 bg-blue-100 text-2xl flex items-center justify-center rounded-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                        🛒
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-lg">Continue as Buyer</h3>
                                        <p className="text-gray-500 text-sm">Buy fresh produce directly</p>
                                    </div>
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
                                {step === 'phone' ? (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold">+91</span>
                                            <input
                                                type="tel"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                                                placeholder="98765 43210"
                                                required
                                                pattern="[0-9]{10}"
                                                maxLength={10}
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Enter OTP</label>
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
                                    className={`w-full py-3.5 rounded-lg text-white font-bold text-lg shadow-lg hover:-translate-y-0.5 transition-all ${selectedRole === 'farmer'
                                        ? "bg-green-600 hover:bg-green-700 shadow-green-200"
                                        : "bg-blue-600 hover:bg-blue-700 shadow-blue-200"
                                        }`}
                                >
                                    {step === 'phone' ? 'Get OTP' : 'Verify & Login'}
                                </button>

                                <button
                                    type="button"
                                    onClick={handleBack}
                                    className="w-full py-2 text-gray-500 font-medium hover:text-gray-800 transition-colors"
                                >
                                    Back
                                </button>
                            </form>
                        )}

                        <div className="mt-8 text-center">
                            <p className="text-sm text-gray-500">
                                Don't have an account?{" "}
                                <Link href="/signup" className="text-green-600 font-bold hover:underline">
                                    Sign up
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
