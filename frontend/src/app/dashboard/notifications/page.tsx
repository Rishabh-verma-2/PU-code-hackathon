"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Bell, Search, Filter, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useNotifications } from "@/context/NotificationContext";
import { formatDistanceToNow } from "date-fns";

export default function NotificationsPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const { notifications, markAsRead, markAllAsRead } = useNotifications();
    const [filter, setFilter] = useState<'all' | 'unread'>('all');

    const filteredNotifications = filter === 'all'
        ? notifications
        : notifications.filter(n => !n.isRead);

    const getIcon = (type: string) => {
        switch (type) {
            case 'ORDER_PLACED': return '📦';
            case 'ORDER_ACCEPTED': return '✅';
            case 'ORDER_REJECTED': return '❌';
            case 'ORDER_SHIPPED': return '🚚';
            case 'ORDER_COMPLETED': return '🎉';
            default: return '🔔';
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-6 pb-24 pt-4">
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
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap shadow-sm transition-colors ${filter === 'all' ? 'bg-gray-900 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                    >
                        {t("notifications.filter.all")}
                    </button>
                    <button
                        onClick={() => setFilter('unread')}
                        className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap shadow-sm transition-colors ${filter === 'unread' ? 'bg-gray-900 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                    >
                        {t("notifications.filter.unread")}
                    </button>
                </div>

                {notifications.some(n => !n.isRead) && (
                    <button
                        onClick={() => markAllAsRead()}
                        className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                        <Check className="w-4 h-4" /> Mark all read
                    </button>
                )}
            </div>

            {/* Notifications List */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-100">
                    {filteredNotifications.length > 0 ? (
                        filteredNotifications.map((notification) => (
                            <div
                                key={notification._id}
                                onClick={() => !notification.isRead && markAsRead(notification._id)}
                                className={`p-4 md:p-6 hover:bg-gray-50 transition-colors flex gap-4 cursor-pointer ${!notification.isRead ? 'bg-blue-50/40 relative' : ''}`}
                            >
                                {!notification.isRead && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500"></div>
                                )}
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border ${!notification.isRead ? 'bg-white border-green-100 text-green-600' : 'bg-gray-50 border-gray-100 text-gray-400'
                                    }`}>
                                    <span className="text-xl">{getIcon(notification.type)}</span>
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 mb-1">
                                        <h3 className={`text-base ${!notification.isRead ? 'font-black text-gray-900' : 'font-bold text-gray-700'}`}>
                                            {notification.type.replace(/_/g, " ")}
                                        </h3>
                                        <span className="text-xs font-bold text-gray-400 whitespace-nowrap">
                                            {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                                        </span>
                                    </div>
                                    <p className={`text-sm ${!notification.isRead ? 'text-gray-800 font-medium' : 'text-gray-500'}`}>
                                        {notification.message}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="p-12 text-center">
                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                                <Bell className="w-8 h-8" />
                            </div>
                            <p className="font-bold text-gray-400">No notifications found.</p>
                        </div>
                    )}
                </div>

                {/* Empty State / Pagination */}
                {filteredNotifications.length > 0 && (
                    <div className="p-4 border-t border-gray-100 bg-gray-50 text-center">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t("notifications.end")}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
