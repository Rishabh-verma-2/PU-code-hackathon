"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Tractor, ShoppingCart } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function SignupPage() {
    const router = useRouter();
    const { t } = useLanguage();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 pt-20 font-sans text-gray-900">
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
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">
                        {t("auth.createAccount")}
                    </h1>
                    <p className="text-gray-500 text-sm">
                        {t("auth.joinSmartFasal")}
                    </p>
                </div>

                <div className="px-8 pb-8">
                    {/* --- Role Selection Screen --- */}
                    <div className="space-y-4 animate-fade-in">
                        <Link href="/signup/farmer">
                            <button
                                className="w-full p-4 border-2 border-green-100 rounded-xl hover:border-green-600 hover:bg-green-50 transition-all group flex items-center gap-4 text-left mb-4"
                            >
                                <div className="w-12 h-12 bg-green-100 text-2xl flex items-center justify-center rounded-full group-hover:bg-green-600 group-hover:text-white transition-colors">
                                    <Tractor className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">{t("auth.joinFarmer")}</h3>
                                    <p className="text-gray-500 text-sm">{t("auth.sellCrops")}</p>
                                </div>
                            </button>
                        </Link>

                        <Link href="/signup/buyer">
                            <button
                                className="w-full p-4 border-2 border-blue-100 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition-all group flex items-center gap-4 text-left"
                            >
                                <div className="w-12 h-12 bg-blue-100 text-2xl flex items-center justify-center rounded-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <ShoppingCart className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">{t("auth.joinBuyer")}</h3>
                                    <p className="text-gray-500 text-sm">{t("auth.buyProduce")}</p>
                                </div>
                            </button>
                        </Link>
                    </div>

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

            <div className="absolute bottom-6 text-center">
                <p className="text-gray-400 text-xs font-medium">{t("auth.safeSecure")} • SmartFasal</p>
            </div>
        </div>
    );
}
