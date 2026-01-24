"use client";

import { useState, useEffect } from "react";
import Footer from "@/components/Footer";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { newsService, NewsArticle } from "@/services/newsService";
import { Loader2 } from "lucide-react";

// Categories
const NEWS_CATEGORIES = ["All", "Policy", "Market", "Technology", "Weather"];

export default function NewsPage() {
    const { t } = useLanguage();
    const [activeCategory, setActiveCategory] = useState("All");
    const [articles, setArticles] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const data = await newsService.getLatestNews();

                // Enhance articles with categories based on keywords
                const processedArticles = data.map(article => {
                    const title = article.title.toLowerCase();
                    let category = "Policy"; // Default (PIB is mostly policy)

                    if (title.includes("weather") || title.includes("rain") || title.includes("monsoon")) category = "Weather";
                    else if (title.includes("market") || title.includes("price") || title.includes("export") || title.includes("trade")) category = "Market";
                    else if (title.includes("tech") || title.includes("digital") || title.includes("drone") || title.includes("ai")) category = "Technology";

                    return {
                        ...article,
                        category,
                        readTime: "3 min read", // Estimate
                        date: new Date(article.pubDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                    };
                });

                setArticles(processedArticles);
            } catch (err) {
                console.error("News fetch error", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchNews();
    }, []);

    const filteredNews = activeCategory === "All"
        ? articles
        : articles.filter(news => news.category === activeCategory);

    const featuredArticle = filteredNews.length > 0 ? filteredNews[0] : null;
    const gridArticles = filteredNews.filter(n => n.id !== featuredArticle?.id);

    // Categories translation map helper
    const getCategoryLabel = (cat: string) => {
        const key = `news.cat.${cat.toLowerCase()}`;
        // @ts-ignore
        const translated = t(key);
        // If translation returns key (missing) or empty, show capitalised category
        return (translated && translated !== key) ? translated : cat;
    };

    return (
        <div className="min-h-screen bg-gray-50/50 pt-36 lg:pt-44 pb-20">
            {/* Background Decor */}
            <div className="fixed top-0 left-0 w-full h-[50vh] bg-linear-to-b from-green-50/50 to-transparent -z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-12 text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-4">
                        {t("news.insights")} <span className="text-transparent bg-clip-text bg-linear-to-r from-green-600 to-emerald-600">{t("news.updates")}</span>
                    </h1>
                    <p className="text-lg text-gray-500 max-w-2xl font-medium">
                        {t("news.subtitle")}
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-2 mb-12 sticky top-32 md:top-40 z-50 bg-white/80 backdrop-blur-xl p-2 rounded-2xl border border-white/50 shadow-lg shadow-gray-100/50 w-full md:w-fit">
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
                    {isLoading ? (
                        <div className="flex justify-center py-20">
                            <Loader2 className="w-12 h-12 text-green-600 animate-spin" />
                        </div>
                    ) : (
                        <>
                            {/* Featured Article */}
                            {featuredArticle && (
                                <div onClick={() => window.open(featuredArticle.link, '_blank')} className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-xl shadow-gray-200/50 border border-gray-100 grid md:grid-cols-2 gap-0 cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                                    <div className="relative h-[300px] md:h-[450px] overflow-hidden">
                                        <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                                        {featuredArticle.image && (
                                            <img
                                                src={featuredArticle.image}
                                                alt={featuredArticle.title}
                                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                onError={(e) => {
                                                    // Fallback if image load fails
                                                    e.currentTarget.src = "https://plus.unsplash.com/premium_photo-1661962692059-55d5a4319814?auto=format&fit=crop&q=80&w=800";
                                                }}
                                            />
                                        )}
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
                                            <span>{featuredArticle.source}</span>
                                        </div>
                                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 group-hover:text-green-700 transition-colors leading-tight">
                                            {featuredArticle.title}
                                        </h2>
                                        <div className="text-gray-500 text-lg leading-relaxed mb-8 flex-1" dangerouslySetInnerHTML={{ __html: featuredArticle.description.substring(0, 150) + "..." }}></div>
                                        <div className="flex items-center gap-2 text-green-600 font-black group/link">
                                            {t("news.readFull")}
                                            <svg className="w-5 h-5 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* News Grid */}
                            {gridArticles.length > 0 ? (
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {gridArticles.map((article) => (
                                        <div key={article.id} onClick={() => window.open(article.link, '_blank')} className="group bg-white rounded-4xl p-4 shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-green-900/5 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full cursor-pointer">
                                            <div className="relative h-56 rounded-3xl overflow-hidden mb-5">
                                                <div className="absolute inset-0 bg-gray-100"></div>
                                                <img
                                                    src={article.image || "https://images.unsplash.com/photo-1595839052001-f9db170940dc?auto=format&fit=crop&q=80&w=800"}
                                                    alt={article.title}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                    onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1595839052001-f9db170940dc?auto=format&fit=crop&q=80&w=800"; }}
                                                />
                                                <span className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-md text-gray-800 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm">
                                                    {getCategoryLabel(article.category)}
                                                </span>
                                            </div>
                                            <div className="px-2 flex flex-col flex-1">
                                                <div className="flex items-center gap-2 text-xs font-bold text-gray-400 mb-3">
                                                    <span>{article.date}</span>
                                                </div>
                                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors leading-snug">
                                                    {article.title}
                                                </h3>
                                                {/* <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2 flex-1">
                                                    {article.description}
                                                </p> */}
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
                            ) : (
                                !featuredArticle && <div className="text-center py-10 text-gray-500">No updates found for this category.</div>
                            )}
                        </>
                    )}
                </div>
            </div>

            <div className="mt-32">
                <Footer />
            </div>
        </div>
    );
}
