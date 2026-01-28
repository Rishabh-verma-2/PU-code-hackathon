import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from "@/context/LanguageContext";
import { mandiService } from '@/services/mandiService';

// Initial Data Structure
const INITIAL_COMMODITIES = [
    {
        category: "Cereals",
        items: [
            { name: "Wheat", price: "Loading...", trend: "stable", color: "bg-amber-100", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400" },
            { name: "Rice", price: "Loading...", trend: "stable", color: "bg-orange-50", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400" },
            { name: "Maize", price: "Loading...", trend: "stable", color: "bg-yellow-100", image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=400" },
        ]
    },
    {
        category: "Vegetables",
        items: [
            { name: "Onion", price: "Loading...", trend: "stable", color: "bg-red-50", image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=400" },
            { name: "Potato", price: "Loading...", trend: "stable", color: "bg-yellow-50", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400" },
            { name: "Tomato", price: "Loading...", trend: "stable", color: "bg-red-100", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400" },
        ]
    }
];

const PopularCommodities = () => {
    const { t } = useLanguage();
    const [categories, setCategories] = useState(INITIAL_COMMODITIES);

    useEffect(() => {
        const fetchRealPrices = async () => {
            try {
                // Fetch a large batch to increase finding odds
                const response = await mandiService.getPrices(200);

                if (response.success && response.records) {
                    const updatedCategories = INITIAL_COMMODITIES.map(category => ({
                        ...category,
                        items: category.items.map(item => {
                            // Find matching record (Case insensitive partial match)
                            // e.g. "Wheat" matches "Wheat", "Local Wheat", etc.
                            // e.g. "Rice" matches "Paddy(Dhan)" (Special handling maybe?)

                            let match = response.records.find((r: any) =>
                                r.commodity.toLowerCase().includes(item.name.toLowerCase())
                            );

                            // Fallback for Rice -> Paddy
                            if (!match && item.name === "Rice") {
                                match = response.records.find((r: any) =>
                                    r.commodity.toLowerCase().includes("paddy") || r.commodity.toLowerCase().includes("dhan")
                                );
                            }

                            if (match) {
                                return {
                                    ...item,
                                    price: `₹${match.modal_price}/q`,
                                    trend: 'stable', // We'd need historical data for real trend
                                    location: match.market // Optional: could show market source
                                };
                            }

                            // Keep default/mock if not found, or show N/A
                            return { ...item, price: "N/A" };
                        })
                    }));
                    setCategories(updatedCategories);
                }
            } catch (error) {
                console.error("Failed to fetch popular commodity prices", error);
            }
        };

        fetchRealPrices();
    }, []);

    const COMMODITIES = [
        {
            category: t("cat.cereals"),
            items: [
                { name: t("comm.wheat"), price: "₹2,450/q", trend: "up", color: "bg-amber-100" },
                { name: t("comm.rice"), price: "₹3,100/q", trend: "stable", color: "bg-orange-50" },
                { name: t("comm.maize"), price: "₹2,200/q", trend: "down", color: "bg-yellow-100" },
            ]
        },
        {
            category: t("cat.vegetables"),
            items: [
                { name: t("comm.onion"), price: "₹1,980/q", trend: "down", color: "bg-red-50" },
                { name: t("comm.potato"), price: "₹1,400/q", trend: "up", color: "bg-yellow-50" },
                { name: t("comm.tomato"), price: "₹2,800/q", trend: "up", color: "bg-red-100" },
            ]
        },
        {
            category: t("cat.oilseeds"),
            items: [
                { name: t("comm.soybean"), price: "₹5,200/q", trend: "up", color: "bg-green-100" },
                { name: t("comm.groundnut"), price: "₹6,100/q", trend: "stable", color: "bg-orange-100" },
                { name: t("comm.mustard"), price: "₹5,450/q", trend: "up", color: "bg-yellow-200" },
            ]
        }
    ];

    return (
        <section className="py-4 bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="mb-10 text-center sm:text-left">
                <h2 className="text-3xl font-extrabold text-green-950 mb-2">
                    {t("pop.title")}
                </h2>
                <p className="text-gray-600 font-medium text-lg">
                    {t("pop.subtitle")}
                </p>
            </div>

            <div className="space-y-12">
                {categories.map((category, catIndex) => (
                    <div key={catIndex} className="space-y-6">

                        {/* Category Header */}
                        <div className="flex items-center justify-between px-1">
                            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-green-500 rounded-full"></span>
                                {category.category}
                            </h3>
                            <Link href={`/market-prices?category=${category.category.toLowerCase()}`} className="text-green-600 font-bold text-sm hover:underline flex items-center gap-1 transition-all hover:translate-x-1">
                                {t("hero.viewAll")} <span className="text-lg">→</span>
                            </Link>
                        </div>

                        {/* Cards Container - Horizontal Scroll on Mobile, Grid on Desktop */}
                        <div className="flex overflow-x-auto pb-6 sm:pb-0 gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
                            {category.items.map((item: any, itemIndex: number) => (
                                <div
                                    key={itemIndex}
                                    className="min-w-[200px] w-[200px] sm:w-auto snap-start bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group shrink-0"
                                >
                                    <div className={`h-28 ${item.color} rounded-t-2xl relative overflow-hidden group-hover:opacity-90 transition-opacity`}>
                                        {/* Real Image */}
                                        {item.image && (
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                        )}
                                        {/* Placeholder Pattern/Icon Fallback if specific styling or no image */}
                                        {!item.image && (
                                            <div className="absolute inset-0 flex items-center justify-center opacity-20">
                                                <svg className="w-16 h-16 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                                                </svg>
                                            </div>
                                        )}
                                    </div>

                                    <div className="p-4">
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-bold text-lg text-gray-900 group-hover:text-green-700 transition-colors">
                                                {item.name}
                                            </h4>
                                            {/* Static trends for now as API lacks history */}
                                            {item.trend === 'up' && <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold">↑</span>}
                                            {item.trend === 'down' && <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-bold">↓</span>}
                                            {item.trend === 'stable' && <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full font-bold">=</span>}
                                        </div>

                                        <p className="text-gray-500 text-sm font-medium mb-1">{t("pop.avgPrice")}</p>
                                        <div className="flex flex-col">
                                            <p className="text-gray-900 font-extrabold text-lg">
                                                {item.price}
                                            </p>
                                            {/* Show matched market name if available */}
                                            {/* @ts-ignore */}
                                            {item.location && (
                                                /* @ts-ignore */
                                                <p className="text-[10px] text-gray-400 mt-0.5 truncate max-w-full">
                                                    {/* @ts-ignore */}
                                                    Source: {item.location}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Mobile "View More" Card at the end of the swipe */}
                            <div className="sm:hidden min-w-[100px] flex items-center justify-center snap-start">
                                <Link href={`/market-prices?category=${category.category.toLowerCase()}`} className="w-12 h-12 rounded-full bg-green-50 border border-green-200 flex items-center justify-center text-green-600 shadow-sm">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                                </Link>
                            </div>

                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default PopularCommodities;
