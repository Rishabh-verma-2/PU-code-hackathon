"use client";

import { useState } from "react";
import Footer from "@/components/Footer";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

// Mock Data
const NEWS_CATEGORIES = ["All", "Policy", "Market", "Technology", "Weather", "Global"];

const NEWS_ARTICLES = [
    {
        id: 1,
        title: "Government Announces New MSP for Rabi Crops 2026-27",
        category: "Policy",
        date: "Jan 10, 2026",
        readTime: "5 min read",
        excerpt: "The Union Cabinet has approved a significant hike in the Minimum Support Price (MSP) for all mandated Rabi crops ensuring 1.5 times returns to farmers.",
        image: "/news/policy.png",
        isFeatured: true
    },
    {
        id: 2,
        title: "AI Drones: The New Eyes of Indian Agriculture",
        category: "Technology",
        date: "Jan 09, 2026",
        readTime: "4 min read",
        excerpt: "From real-time crop health monitoring to precision spraying, how AI-powered drones are revolutionizing farming practices in rural India.",
        image: "/news/tech.png",
        isFeatured: false
    },
    {
        id: 3,
        title: "Wheat Exports Surge by 15% in Q4",
        category: "Market",
        date: "Jan 08, 2026",
        readTime: "3 min read",
        excerpt: "Global demand drives Indian wheat exports to new highs as domestic production exceeds expectations for the third consecutive year.",
        image: "/news/market.png",
        isFeatured: false
    },
    {
        id: 4,
        title: "IMD Predicts Normal Monsoon for 2026",
        category: "Weather",
        date: "Jan 07, 2026",
        readTime: "2 min read",
        excerpt: "Early forecasts suggest a favorable monsoon season across central and northern India, bringing relief to rain-fed agricultural zones.",
        image: "/news/weather.png",
        isFeatured: false
    },
    {
        id: 5,
        title: "New Hydroponic Farming Subsidy Launched",
        category: "Policy",
        date: "Jan 06, 2026",
        readTime: "6 min read",
        excerpt: "To promote urban farming, the state government introduces a 40% subsidy on setting up commercial hydroponic units.",
        image: "/news/policy.png",
        isFeatured: false
    },
    {
        id: 6,
        title: "Global Coffee Prices Hit 10-Year High",
        category: "Global",
        date: "Jan 05, 2026",
        readTime: "4 min read",
        excerpt: "Impact on Indian coffee planters as global Arabica prices soar due to supply chain disruptions in Brazil and Vietnam.",
        image: "/news/market.png",
        isFeatured: false
    }
];

export default function NewsPage() {
    const { t } = useLanguage();
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredNews = activeCategory === "All"
        ? NEWS_ARTICLES
        : NEWS_ARTICLES.filter(news => news.category === activeCategory);

    const featuredArticle = filteredNews.find(n => n.isFeatured) || filteredNews[0];
    const gridArticles = filteredNews.filter(n => n.id !== featuredArticle?.id);

    // Categories translation map helper (for safety in case mapping changes)
    const getCategoryLabel = (cat: string) => {
        const key = `news.cat.${cat.toLowerCase()}`;
        // @ts-ignore
        return t(key) || cat;
    };

    return (
        <div className="min-h-screen bg-gray-50/50 pt-36 lg:pt-44 pb-20">
            {/* Background Decor */}
            <div className="fixed top-0 left-0 w-full h-[50vh] bg-linear-to-b from-green-50/50 to-transparent -z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-12 text-center md:text-left">
                    {/* <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wide mb-3">
                        Agri-Intelligence
                    </span> */}
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-4">
                        {t("news.insights")} <span className="text-transparent bg-clip-text bg-linear-to-r from-green-600 to-emerald-600">{t("news.updates")}</span>
                    </h1>
                    <p className="text-lg text-gray-500 max-w-2xl font-medium">
                        {t("news.subtitle")}
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-2 mb-12 sticky top-32 md:top-40 z-30 bg-white/80 backdrop-blur-xl p-2 rounded-2xl border border-white/50 shadow-lg shadow-gray-100/50 w-full md:w-fit">
                    {NEWS_CATEGORIES.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${activeCategory === category
                                ? "bg-green-600 text-white shadow-lg shadow-green-600/30 ring-2 ring-green-600 ring-offset-2"
                                : "bg-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                                }`}
                        >
                            {getCategoryLabel(category)}
                        </button>
                    ))}
                </div>

                <div className="space-y-12">
                    {/* Featured Article */}
                    {featuredArticle && (
                        <div className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-xl shadow-gray-200/50 border border-gray-100 grid md:grid-cols-2 gap-0 cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                            <div className="relative h-[300px] md:h-[450px] overflow-hidden">
                                <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                                <img
                                    src={featuredArticle.image}
                                    alt={featuredArticle.title}
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-6 left-6">
                                    <span className="px-4 py-2 bg-white/95 backdrop-blur-md text-green-700 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
                                        {getCategoryLabel(featuredArticle.category)}
                                    </span>
                                </div>
                            </div>
                            <div className="p-8 md:p-12 flex flex-col justify-center relative">
                                <div className="flex items-center gap-3 text-sm font-bold text-gray-400 mb-4">
                                    <span>{featuredArticle.date}</span>
                                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                    <span>{featuredArticle.readTime}</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 group-hover:text-green-700 transition-colors leading-tight">
                                    {featuredArticle.title}
                                </h2>
                                <p className="text-gray-500 text-lg leading-relaxed mb-8 flex-1">
                                    {featuredArticle.excerpt}
                                </p>
                                <div className="flex items-center gap-2 text-green-600 font-black group/link">
                                    {t("news.readFull")}
                                    <svg className="w-5 h-5 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* News Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {gridArticles.map((article) => (
                            <div key={article.id} className="group bg-white rounded-4xl p-4 shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-green-900/5 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full cursor-pointer">
                                <div className="relative h-56 rounded-3xl overflow-hidden mb-5">
                                    <div className="absolute inset-0 bg-gray-100"></div>
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <span className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-md text-gray-800 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm">
                                        {getCategoryLabel(article.category)}
                                    </span>
                                </div>
                                <div className="px-2 flex flex-col flex-1">
                                    <div className="flex items-center gap-2 text-xs font-bold text-gray-400 mb-3">
                                        <span>{article.date}</span>
                                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                        <span>{article.readTime}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors leading-snug">
                                        {article.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2 flex-1">
                                        {article.excerpt}
                                    </p>
                                    <div className="mt-auto pt-4 border-t border-dashed border-gray-100 flex justify-between items-center text-sm font-bold">
                                        <span className="text-gray-400 group-hover:text-gray-600 transition-colors">{t("news.readArticle")}</span>
                                        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-green-600 group-hover:text-white transition-all">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-32">
                <Footer />
            </div>
        </div>
    );
}
