"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [mobileNumber, setMobileNumber] = useState("");
    const [otp, setOtp] = useState("");
    const [showOtp, setShowOtp] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleGetOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        if (mobileNumber.length !== 10) return;
        setIsLoading(true);
        // Simulate API call to send OTP
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsLoading(false);
        setShowOtp(true);
        console.log("OTP sent to:", mobileNumber);
    };

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call to verify OTP
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsLoading(false);
        console.log("Logged in with:", { mobileNumber, otp });
        router.push("/dashboard");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 pt-24 font-sans text-gray-900">

            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute -top-[10%] -left-[10%] w-[500px] h-[500px] bg-green-200/20 rounded-full blur-[100px]" />
                <div className="absolute top-[20%] right-[0%] w-[300px] h-[300px] bg-green-100/40 rounded-full blur-[80px]" />
            </div>

            {/* Back Button */}
            <Link href="/" className="absolute top-24 left-4 z-20 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-gray-100 text-gray-600 hover:text-green-700 transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            </Link>

            {/* Main Card */}
            <div className="relative z-10 w-full max-w-[400px] bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

                {/* Header Section */}
                <div className="px-6 pt-8 pb-4 text-center">
                    <Link href="/" className="inline-block mb-4">
                        <div className="w-20 h-20 mx-auto bg-green-50 rounded-full flex items-center justify-center shadow-inner">
                            <Image
                                src="/logo.png"
                                alt="SmartFasal Logo"
                                width={60}
                                height={60}
                                className="object-contain"
                            />
                        </div>
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">
                        Welcome to <span className="text-green-700">SmartFasal</span>
                    </h1>
                    <p className="text-gray-500 text-sm">
                        {showOtp ? "Enter the OTP sent to your mobile" : "Log in to check live mandi prices"}
                    </p>
                </div>

                {/* Content */}
                <div className="px-6 pb-8">

                    {!showOtp ? (
                        // Step 1: Mobile Number
                        <form onSubmit={handleGetOtp} className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">Mobile Number</label>
                                <div className="relative flex items-center">
                                    <span className="absolute left-4 text-green-800 font-bold text-lg">+91</span>
                                    <div className="absolute left-[3.5rem] h-6 w-px bg-gray-300"></div>
                                    <input
                                        type="tel"
                                        value={mobileNumber}
                                        onChange={(e) => {
                                            const val = e.target.value.replace(/\D/g, '');
                                            if (val.length <= 10) setMobileNumber(val);
                                        }}
                                        className="w-full pl-16 pr-10 py-3.5 bg-green-50/30 border border-green-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-700 transition-all font-medium text-lg placeholder:text-gray-400 text-gray-900"
                                        placeholder="Enter 10-digit mobile number"
                                        required
                                    />
                                    <div className="absolute right-4 text-green-800">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || mobileNumber.length < 10}
                                className="w-full py-3.5 bg-[#1a4d2e] hover:bg-[#143d24] text-white font-bold text-lg rounded-xl shadow-lg shadow-green-900/10 transform transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                {isLoading ? "Sending..." : "Get OTP"}
                            </button>

                            <div className="flex items-center justify-center gap-2 text-gray-500 text-xs font-medium">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                                <span>Secure login. No spam calls.</span>
                            </div>
                        </form>
                    ) : (
                        // Step 2: OTP Input
                        <form onSubmit={handleVerifyOtp} className="space-y-6">
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-sm font-semibold text-gray-900">OTP Code</label>
                                    <button type="button" onClick={() => setShowOtp(false)} className="text-sm text-green-700 font-medium hover:underline">Change Number</button>
                                </div>
                                <input
                                    type="text"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                    className="w-full px-5 py-3.5 bg-green-50/30 border border-green-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-700 transition-all font-medium text-lg text-center tracking-[0.5em] text-gray-900 placeholder:tracking-normal placeholder:text-gray-400"
                                    placeholder="• • • • • •"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || otp.length < 4}
                                className="w-full py-3.5 bg-[#1a4d2e] hover:bg-[#143d24] text-white font-bold text-lg rounded-xl shadow-lg shadow-green-900/10 transform transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                {isLoading ? "Verifying..." : "Verify & Login"}
                            </button>

                            <div className="text-center">
                                <p className="text-gray-500 text-sm">
                                    Didn't receive code? <button type="button" className="text-green-700 font-bold hover:underline">Resend</button>
                                </p>
                            </div>
                        </form>
                    )}

                    {/* Sign Up Link */}
                    <div className="mt-6 text-center border-t border-gray-100 pt-6">
                        <p className="text-gray-500 font-medium text-sm">
                            Don't have an account?{" "}
                            <Link href="/signup" className="text-green-700 font-bold hover:underline transition-all">
                                Create Account
                            </Link>
                        </p>
                    </div>

                </div>
            </div>

            {/* Footer Branding */}
            <div className="absolute bottom-6 text-center">
                <p className="text-gray-400 text-xs font-medium">From SmartFasal Team</p>
            </div>

        </div>
    );
}
