"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bell, Check, Clock, Filter, MoreHorizontal } from "lucide-react";

export default function NotificationsPage() {
    const [filter, setFilter] = useState<'all' | 'unread'>('all');

    // Mock Data
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            title: "Bid Accepted",
            message: "Farmer Ramesh Kumar accpeted your bid for 10 Tons of Wheat",
            time: "5 mins ago",
            unread: true,
            type: "order"
        },
        {
            id: 2,
            title: "New Matching Listing",
            message: "New Wheat listing in your preferred location (Kolar Mandi)",
            time: "2 hours ago",
            unread: false,
            type: "alert"
        },
        {
            id: 3,
            title: "Order Delivered",
            message: "Order #ON12345 has been delivered to your warehouse.",
            time: "1 day ago",
            unread: false,
            type: "delivery"
        },
        {
            id: 4,
            title: "Price Alert",
            message: "Onion prices in Nashik Mandi dropped by 5%",
            time: "2 days ago",
            unread: true,
            type: "price"
        }
    ]);

    const filteredNotifications = filter === 'all'
        ? notifications
        : notifications.filter(n => n.unread);

    const markAsRead = (id: number) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, unread: false } : n
        ));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, unread: false })));
    };

    return (
        <div className="p-4 md:p-8 max-w-3xl mx-auto pb-24 space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link href="/dashboard/buyer" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <div className="flex-1">
                    <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
                </div>
                <button
                    onClick={markAllAsRead}
                    className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                    Mark all as read
                </button>
            </div>

            {/* Filters */}
            <div className="flex gap-2 border-b border-gray-100 pb-1">
                <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 text-sm font-bold rounded-full transition-colors ${filter === 'all'
                            ? "bg-gray-900 text-white"
                            : "text-gray-500 hover:bg-gray-100"
                        }`}
                >
                    All
                </button>
                <button
                    onClick={() => setFilter('unread')}
                    className={`px-4 py-2 text-sm font-bold rounded-full transition-colors ${filter === 'unread'
                            ? "bg-gray-900 text-white"
                            : "text-gray-500 hover:bg-gray-100"
                        }`}
                >
                    Unread
                </button>
            </div>

            {/* List */}
            <div className="space-y-4">
                {filteredNotifications.length > 0 ? (
                    filteredNotifications.map((notification) => (
                        <div
                            key={notification.id}
                            onClick={() => markAsRead(notification.id)}
                            className={`p-4 rounded-2xl border transition-all cursor-pointer group ${notification.unread
                                    ? "bg-blue-50/50 border-blue-100 hover:border-blue-200"
                                    : "bg-white border-gray-100 hover:border-gray-200"
                                }`}
                        >
                            <div className="flex gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${notification.unread ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-500"
                                    }`}>
                                    <Bell className="w-5 h-5" />
                                </div>
                                <div className="flex-1 space-y-1">
                                    <div className="flex justify-between items-start">
                                        <h3 className={`text-sm font-bold ${notification.unread ? "text-gray-900" : "text-gray-600"}`}>
                                            {notification.title}
                                        </h3>
                                        <span className="text-xs text-gray-400 flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {notification.time}
                                        </span>
                                    </div>
                                    <p className={`text-sm ${notification.unread ? "text-gray-800" : "text-gray-500"}`}>
                                        {notification.message}
                                    </p>
                                </div>
                                {notification.unread && (
                                    <div className="mt-1">
                                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <Bell className="w-8 h-8 text-gray-300" />
                        </div>
                        <p>No notifications found.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
