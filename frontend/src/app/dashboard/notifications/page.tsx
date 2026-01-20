"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Bell, Search, Filter } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function NotificationsPage() {
    const router = useRouter();
    const { t } = useLanguage();

    const notifications = [
        {
            id: 1,
            title: t("notifications.demo.orderTitle"),
            message: t("notifications.demo.orderMsg"),
            time: "2 mins ago",
            unread: true,
            type: "order"
        },
        {
            id: 2,
            title: t("notifications.demo.priceTitle"),
            message: t("notifications.demo.priceMsg"),
            time: "1 hour ago",
            unread: true,
            type: "price"
        },
        {
            id: 3,
            title: t("notifications.demo.msgTitle"),
            message: t("notifications.demo.msgMsg"),
            time: "3 hours ago",
            unread: false,
            type: "message"
        },
        {
            id: 4,
            title: t("notifications.demo.listingTitle"),
            message: t("notifications.demo.listingMsg"),
            time: "1 day ago",
            unread: false,
            type: "alert"
        },
        {
            id: 5,
            title: t("notifications.demo.paymentTitle"),
            message: t("notifications.demo.paymentMsg"),
            time: "2 days ago",
            unread: false,
            type: "payment"
        }
    ];

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-6 pb-24 pt-4">
            {/* <button
                onClick={() => router.back()}
                className="fixed top-20 left-4 z-40 flex items-center gap-2 bg-white/80 backdrop-blur-md p-2 rounded-full shadow-sm border border-gray-100 text-gray-600 hover:text-gray-900 transition-all hover:shadow-md"
            >
                <ArrowLeft className="w-5 h-5" />
            </button> */}

            {/* Header */}
            <div className="flex flex-col gap-4 mb-8">

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                            <span className="p-2 bg-green-100 text-green-600 rounded-xl">
                                <Bell className="w-6 h-6" />
                            </span>
                            {t("notifications.title")}
                        </h1>
                        <p className="text-gray-500 mt-1">{t("notifications.subtitle")}</p>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
                <button className="px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-bold whitespace-nowrap shadow-md">{t("notifications.filter.all")}</button>
                <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-full text-sm font-bold whitespace-nowrap">{t("notifications.filter.unread")}</button>
                <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-full text-sm font-bold whitespace-nowrap">{t("notifications.filter.orders")}</button>
                <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-full text-sm font-bold whitespace-nowrap">{t("notifications.filter.market")}</button>
            </div>

            {/* Notifications List */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-100">
                    {notifications.map((notification) => (
                        <div
                            key={notification.id}
                            className={`p-4 md:p-6 hover:bg-gray-50 transition-colors flex gap-4 ${notification.unread ? 'bg-blue-50/40 relative' : ''}`}
                        >
                            {notification.unread && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500"></div>
                            )}
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border ${notification.unread ? 'bg-white border-green-100 text-green-600' : 'bg-gray-50 border-gray-100 text-gray-400'
                                }`}>
                                <Bell className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 mb-1">
                                    <h3 className={`text-base ${notification.unread ? 'font-black text-gray-900' : 'font-bold text-gray-700'}`}>
                                        {notification.title}
                                    </h3>
                                    <span className="text-xs font-bold text-gray-400 whitespace-nowrap">
                                        {notification.time}
                                    </span>
                                </div>
                                <p className={`text-sm ${notification.unread ? 'text-gray-800 font-medium' : 'text-gray-500'}`}>
                                    {notification.message}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State / Pagination */}
                <div className="p-4 border-t border-gray-100 bg-gray-50 text-center">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t("notifications.end")}</p>
                </div>
            </div>
        </div>
    );
}
