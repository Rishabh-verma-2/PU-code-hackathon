"use client";

import Footer from "@/components/Footer";
import Image from "next/image";

const NEWS_ARTICLES = [
    {
        id: 1,
        title: "Government announces new MSP for Rabi crops 2026",
        category: "Policy",
        date: "Jan 10, 2026",
        excerpt: "The Union Cabinet has approved an increase in the Minimum Support Price (MSP) for all mandated Rabi crops for the marketing season 2026-27.",
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "How Al is transforming Indian agriculture",
        category: "Technology",
        date: "Jan 09, 2026",
        excerpt: "From drone-based crop monitoring to Al-driven price prediction, technology is helping farmers increase yield and reduce waste.",
        image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Monsoon Forecast: Normal rainfall expected this year",
        category: "Weather",
        date: "Jan 08, 2026",
        excerpt: "The Meteorological Department predicts a favorable monsoon across central and northern India, promising a bumper Kharif harvest.",
        image: "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "New organic certification norms for export",
        category: "Export",
        date: "Jan 07, 2026",
        excerpt: "Exporters must now adhere to the updated NPOP guidelines for all organic produce shipped to European markets.",
        image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1000&auto=format&fit=crop"
    }
];

export default function NewsPage() {
    return (
        <div className="min-h-screen bg-gray-50 pt-44 lg:pt-52 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                    <h1 className="text-4xl font-extrabold text-green-950 mb-4">Agri News & Insights</h1>
                    <p className="text-lg text-gray-600">Stay updated with the latest trends, policies, and tech in agriculture.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Featured Article */}
                    <div className="lg:col-span-2 group">
                        <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100 flex flex-col md:flex-row hover:shadow-2xl transition-all duration-500">
                            <div className="md:w-1/2 h-[300px] md:h-auto relative overflow-hidden">
                                <img
                                    src={NEWS_ARTICLES[0].image}
                                    alt={NEWS_ARTICLES[0].title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-6 left-6 px-4 py-2 bg-green-600 text-white rounded-full text-xs font-black uppercase tracking-widest">
                                    {NEWS_ARTICLES[0].category}
                                </div>
                            </div>
                            <div className="md:w-1/2 p-10 flex flex-col justify-center">
                                <span className="text-gray-400 font-bold text-sm mb-4">{NEWS_ARTICLES[0].date}</span>
                                <h2 className="text-3xl font-black text-gray-900 mb-6 group-hover:text-green-700 transition-colors leading-tight">
                                    {NEWS_ARTICLES[0].title}
                                </h2>
                                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                                    {NEWS_ARTICLES[0].excerpt}
                                </p>
                                <button className="self-start px-8 py-3 bg-gray-900 text-white font-bold rounded-2xl hover:bg-green-600 transition-all">
                                    Read Full Article
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Secondary Articles */}
                    {NEWS_ARTICLES.slice(1).map((article) => (
                        <div key={article.id} className="group">
                            <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all h-full flex flex-col">
                                <div className="h-64 relative overflow-hidden">
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-md text-green-700 rounded-full text-[10px] font-black uppercase tracking-widest">
                                        {article.category}
                                    </div>
                                </div>
                                <div className="p-8 flex-1 flex flex-col">
                                    <span className="text-gray-400 font-bold text-xs mb-3">{article.date}</span>
                                    <h3 className="text-xl font-black text-gray-900 mb-4 group-hover:text-green-700 transition-colors">
                                        {article.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm mb-6 flex-1 line-clamp-2">
                                        {article.excerpt}
                                    </p>
                                    <div className="pt-4 border-t border-gray-50">
                                        <button className="text-green-600 font-black text-sm hover:underline flex items-center gap-2">
                                            Keep Reading <span>&rarr;</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="mt-20">
                <Footer />
            </div>
        </div>
    );
}
