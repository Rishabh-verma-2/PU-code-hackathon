
"use client";

import { Search, HelpCircle, MessageCircle, FileText, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

// Icons specific to this file to avoid cluttering imports
import { UserPlus, Sprout, IndianRupee, Truck } from "lucide-react";

export default function HelpCenter() {
    const { t } = useLanguage();

    const categories = [
        {
            icon: <UserPlus className="w-6 h-6 text-green-600" />,
            title: t("help.cat.gettingStarted"),
            articles: [t("help.art.account"), t("help.art.verify"), t("help.art.profile")]
        },
        {
            icon: <Sprout className="w-6 h-6 text-green-600" />,
            title: t("help.cat.buyingSelling"),
            articles: [t("help.art.listing"), t("help.art.searchBuyers"), t("help.art.quality")]
        },
        {
            icon: <IndianRupee className="w-6 h-6 text-green-600" />,
            title: t("help.cat.payments"),
            articles: [t("help.art.withdrawals"), t("help.art.security"), t("help.art.fees")]
        },
        {
            icon: <Truck className="w-6 h-6 text-green-600" />,
            title: t("help.cat.orders"),
            articles: [t("help.art.tracking"), t("help.art.manageOrders"), t("help.art.dispute")]
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen pb-24">
            {/* Hero Search */}
            <div className="bg-green-900 text-white pt-40 pb-20 px-4 text-center">
                <h1 className="text-3xl md:text-4xl font-black mb-6">{t("help.title")}</h1>
                <div className="max-w-xl mx-auto relative text-gray-900">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder={t("help.search")}
                        className="w-full pl-12 pr-4 py-4 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                </div>
            </div>

            {/* Categories */}
            <div className="max-w-5xl mx-auto px-4 -mt-8 grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                {categories.map((cat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                                {cat.icon}
                            </div>
                            <h3 className="font-bold text-lg text-gray-900">{cat.title}</h3>
                        </div>
                        <ul className="space-y-3">
                            {cat.articles.map((article, i) => (
                                <li key={i}>
                                    <Link href="#" className="flex items-center justify-between text-gray-600 hover:text-green-600 text-sm font-medium transition-colors group">
                                        {article}
                                        <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Support Contact */}
            <div className="max-w-3xl mx-auto mt-16 text-center px-4">
                <h2 className="text-2xl font-bold text-gray-900 mb-8">{t("help.stillNeed")}</h2>
                <div className="grid md:grid-cols-2 gap-4">
                    <Link href="/contact" className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-green-500 hover:shadow-md transition-all group">
                        <MessageCircle className="w-8 h-8 text-green-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                        <h3 className="font-bold text-gray-900">{t("help.contactSupport")}</h3>
                        <p className="text-sm text-gray-500 mt-1">{t("help.contactDesc")}</p>
                    </Link>
                    <Link href="#" className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-green-500 hover:shadow-md transition-all group">
                        <FileText className="w-8 h-8 text-green-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                        <h3 className="font-bold text-gray-900">{t("help.community")}</h3>
                        <p className="text-sm text-gray-500 mt-1">{t("help.communityDesc")}</p>
                    </Link>
                </div>
            </div>
        </div>
    );
}



