"use client";

import { useState, useEffect } from "react";

interface Commodity {
    id: number;
    name: string;
    price: number;
    change: number;
    unit: string;
}

const INITIAL_COMMODITIES: Commodity[] = [
    { id: 1, name: "Wheat (Kanak)", price: 2450, change: 1.2, unit: "q" },
    { id: 2, name: "Rice (Paddy)", price: 3200, change: -0.8, unit: "q" },
    { id: 3, name: "Tomato", price: 45, change: 5.4, unit: "kg" },
    { id: 4, name: "Onion", price: 35, change: -2.1, unit: "kg" },
    { id: 5, name: "Potato", price: 28, change: 0.5, unit: "kg" },
    { id: 6, name: "Soybean", price: 5400, change: 3.2, unit: "q" },
    { id: 7, name: "Cotton", price: 7200, change: 0.8, unit: "q" },
    { id: 8, name: "Mustard", price: 5800, change: -1.5, unit: "q" },
    { id: 9, name: "Maize", price: 2100, change: 0.4, unit: "q" },
    { id: 10, name: "Apple", price: 140, change: 2.7, unit: "kg" },
];

export default function PriceTicker() {
    const [commodities, setCommodities] = useState<Commodity[]>(INITIAL_COMMODITIES);

    useEffect(() => {
        const interval = setInterval(() => {
            setCommodities(prev => prev.map(item => {
                const fluctuation = (Math.random() - 0.5) * (item.unit === 'q' ? 20 : 1);
                const newPrice = Math.max(0, item.price + fluctuation);
                const changeShift = (Math.random() - 0.5) * 0.4;
                const newChange = item.change + changeShift;

                return {
                    ...item,
                    price: Math.round(newPrice * 100) / 100,
                    change: Math.round(newChange * 10) / 10
                };
            }));
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full bg-green-950 border-b border-green-800/30 overflow-hidden py-1.5 flex items-center relative select-none">
            {/* Glossy overlay effect */}
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent pointer-events-none"></div>

            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-linear-to-r from-green-950 to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-linear-to-l from-green-950 to-transparent z-10"></div>

            <div className="animate-ticker">
                {/* Loop commodities twice for infinite effect */}
                {[...commodities, ...commodities].map((item, idx) => (
                    <div
                        key={`${item.id}-${idx}`}
                        className="flex items-center space-x-4 mx-10 group/item transition-all duration-500"
                    >
                        <div className="flex flex-col">
                            <span className="text-[10px] text-green-400/70 font-bold uppercase tracking-widest leading-none mb-1">
                                {item.unit === 'q' ? 'Per Quintal' : 'Per KG'}
                            </span>
                            <span className="text-white font-bold text-sm sm:text-base tracking-tight group-hover/item:text-green-400 transition-colors">
                                {item.name}
                            </span>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-white font-mono font-medium text-sm sm:text-base bg-white/5 px-2 py-1 rounded border border-white/10">
                                ₹{item.price.toLocaleString()}
                            </span>

                            <div className={`flex items-center gap-1 font-bold text-xs sm:text-sm ${item.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                <span className={`transition-transform duration-500 ${item.change >= 0 ? 'group-hover/item:-translate-y-1' : 'group-hover/item:translate-y-1'}`}>
                                    {item.change >= 0 ? (
                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z" /></svg>
                                    ) : (
                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z" /></svg>
                                    )}
                                </span>
                                <span>{Math.abs(item.change)}%</span>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="h-6 w-px bg-white/10 ml-8"></div>
                    </div>
                ))}
            </div>

            {/* Live Indicator */}
            <div className="absolute left-4 z-20 flex items-center gap-2 bg-green-900/80 backdrop-blur-md px-2 py-1 rounded-full border border-green-700/50 shadow-lg pointer-events-none">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-black text-white uppercase tracking-tighter">LIVE</span>
            </div>
        </div>
    );
}
