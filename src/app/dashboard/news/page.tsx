"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NewsPage() {
    const router = useRouter();
    const [filter, setFilter] = useState<'All' | 'Market' | 'Govt' | 'Weather'>('All');

    const newsItems = [
        {
            id: 1,
            category: "Govt",
            title: "New Subsidy Announced for Drip Irrigation Systems",
            summary: "The central government has increased the subsidy for small farmers installing drip irrigation by 15%.",
            source: "Kisan Aayog",
            time: "2 hours ago",
            icon: "💧",
            bg: "bg-blue-100 text-blue-600"
        },
        {
            id: 2,
            category: "Market",
            title: "Onion Prices Expected to Rise Next Week",
            summary: "Due to heavy rains in Nashik, supply has been affected, likely pushing mandi prices up by ₹200/quintal.",
            source: "Mandi Insights",
            time: "5 hours ago",
            icon: "📈",
            bg: "bg-green-100 text-green-600"
        },
        {
            id: 3,
            category: "Weather",
            title: "Heavy Rainfall Alert for Maharashtra",
            summary: "IMD predicts heavy to very heavy rainfall in Pune and Satara districts over the next 48 hours.",
            source: "IMD Weather",
            time: "Just now",
            icon: "⛈️",
            bg: "bg-gray-100 text-gray-600"
        },
        {
            id: 4,
            category: "Market",
            title: "Export Ban on Non-Basmati Rice Lifted",
            summary: "Good news for rice growers as the government eases export restrictions to boost global trade.",
            source: "AgriNews Daily",
            time: "1 day ago",
            icon: "🍚",
            bg: "bg-yellow-100 text-yellow-600"
        }
    ];

    const filteredNews = filter === 'All' ? newsItems : newsItems.filter(item => item.category === filter);

    return (
        <div className="min-h-screen bg-gray-50 pt-24 px-4 sm:px-6 lg:px-8 pb-24 md:pb-12">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-6 flex items-center gap-4">
                    <button onClick={() => router.back()} className="p-2 bg-white rounded-full border border-gray-200 hover:bg-gray-50 text-gray-600 transition-all">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Agri News 📰</h1>
                        <p className="text-gray-500 text-sm">Stay updated with latest trends</p>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex gap-2 overflow-x-auto pb-4 mb-2 no-scrollbar">
                    {['All', 'Market', 'Govt', 'Weather'].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat as any)}
                            className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-all border ${filter === cat
                                ? 'bg-green-600 text-white border-green-600 shadow-md shadow-green-200'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* News Feed */}
                <div className="space-y-4">
                    {filteredNews.map((news) => (
                        <div key={news.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex gap-4">
                                {/* Thumbnail Placeholder */}
                                <div className={`w-20 h-20 rounded-xl flex-shrink-0 flex items-center justify-center text-3xl ${news.bg}`}>
                                    {news.icon}
                                </div>

                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                                            {news.category}
                                        </span>
                                        <span className="text-[10px] text-gray-400">{news.time}</span>
                                    </div>
                                    <h3 className="font-bold text-gray-900 leading-tight mb-2">{news.title}</h3>
                                    <p className="text-xs text-gray-500 line-clamp-2 mb-2">{news.summary}</p>
                                    <p className="text-[10px] font-bold text-gray-400">Source: {news.source}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Newsletter Box */}
                <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white text-center shadow-lg shadow-blue-200">
                    <h3 className="font-bold text-lg mb-2">Subscribe to Daily Updates</h3>
                    <p className="text-sm text-blue-100 mb-4">Get the most important agri-news delivered to your WhatsApp.</p>
                    <button className="bg-white text-blue-700 px-6 py-2 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors w-full">
                        Join WhatsApp Channel
                    </button>
                </div>
            </div>
        </div>
    );
}
