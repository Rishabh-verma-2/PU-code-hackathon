"use client";

import Link from "next/link";
import { useState } from "react";

export default function NotificationsPage() {
    // Mock Data - In a real app, this would fetch from an API
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'Bid Received', message: 'Buyer Raj has bid ₹2,500/qt for your Wheat. This is 5% higher than the market rate.', time: '2 mins ago', type: 'bid', read: false },
        { id: 2, title: 'Price Alert', message: 'Onion prices in Pune Mandi have increased by 10% compared to yesterday. Good time to sell!', time: '1 hr ago', type: 'price', read: false },
        { id: 3, title: 'Product Sold', message: 'Your listing for 50qt Rice has been successfully sold to Trader M.K.', time: '1 day ago', type: 'success', read: true },
        { id: 4, title: 'Profile Update', message: 'Your profile details were successfully updated.', time: '2 days ago', type: 'info', read: true }
    ]);

    return (
        <div className="min-h-screen bg-gray-50 pt-24 px-4 sm:px-6 lg:px-8 pb-12">
            <div className="max-w-3xl mx-auto">

                {/* Header with Back Button */}
                <div className="flex items-center gap-4 mb-8">
                    <Link href="/dashboard" className="p-2 bg-white rounded-full border border-gray-200 hover:bg-gray-50 hover:border-green-300 transition-all text-gray-600 hover:text-green-700">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
                </div>

                {/* Notifications List */}
                <div className="space-y-4">
                    {notifications.length > 0 ? (
                        notifications.map((notif) => (
                            <div key={notif.id} className={`bg-white p-5 rounded-2xl shadow-sm border ${notif.read ? 'border-gray-100' : 'border-green-100 bg-green-50/10'} hover:shadow-md transition-all`}>
                                <div className="flex gap-4">
                                    {/* Icon based on type */}
                                    <div className={`w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center text-xl
                                        ${notif.type === 'bid' ? 'bg-blue-100 text-blue-600' :
                                            notif.type === 'price' ? 'bg-orange-100 text-orange-600' :
                                                notif.type === 'success' ? 'bg-green-100 text-green-600' :
                                                    'bg-gray-100 text-gray-600'}
                                    `}>
                                        {notif.type === 'bid' && '💰'}
                                        {notif.type === 'price' && '📈'}
                                        {notif.type === 'success' && '✅'}
                                        {notif.type === 'info' && 'ℹ️'}
                                    </div>

                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-1">
                                            <h3 className={`font-bold text-base ${notif.read ? 'text-gray-800' : 'text-gray-900'}`}>{notif.title}</h3>
                                            <span className="text-xs text-gray-400 font-medium whitespace-nowrap ml-2">{notif.time}</span>
                                        </div>
                                        <p className="text-sm text-gray-600 leading-relaxed mb-2">
                                            {notif.message}
                                        </p>
                                        {!notif.read && (
                                            <button className="text-xs font-bold text-green-700 hover:underline">
                                                Mark as read
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
                            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                                🔕
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">No Status Updates</h3>
                            <p className="text-gray-500">You're all caught up! Check back later.</p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
