"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { mandiService } from "@/services/mandiService";

interface Commodity {
    id: number;
    name: string;
    price: number;
    change: number;
    unit: string;
}

export default function PriceTicker() {
    const pathname = usePathname();
    const [commodities, setCommodities] = useState<Commodity[]>([]);

    useEffect(() => {
        const fetchTickerData = async () => {
            // Fetch a mix of commodities
            try {
                const data = await mandiService.getPrices(20);
                if (data.success && data.records.length > 0) {
                    const mappedData = data.records.map((record, index) => {
                        // Calculate pseudo-change based on min/max range
                        const min = parseFloat(record.min_price);
                        const max = parseFloat(record.max_price);
                        const price = parseFloat(record.modal_price);

                        let changePercent = 0;
                        // If we have a range, calculate where the current price sits relative to the middle
                        // This gives us a proxy for "strength" of the price today
                        if (max > min) {
                            const mid = (min + max) / 2;
                            const diff = price - mid;
                            // Normalize to a small percentage for display (e.g., -2% to +2%)
                            changePercent = parseFloat(((diff / mid) * 5).toFixed(1));
                        }

                        return {
                            id: index,
                            name: record.commodity,
                            price: price,
                            change: changePercent,
                            unit: "q"
                        };
                    });

                    // Filter duplicates by name to keep ticker clean
                    const unique = mappedData.filter((v, i, a) => a.findIndex(t => (t.name === v.name)) === i);
                    setCommodities(unique);
                }
            } catch (err) {
                console.error("Ticker data fetch failed", err);
            }
        };

        fetchTickerData();

        // Refresh ticker data every 5 minutes (not constantly flashing like before, more realistic)
        const interval = setInterval(fetchTickerData, 300000);
        return () => clearInterval(interval);
    }, []);

    // Hide ticker on market prices page or if specifically requested
    if (pathname === '/market-prices') return null;

    if (commodities.length === 0) return null; // Don't show empty ticker

    return (
        <div className="w-full bg-green-950 border-b border-green-800/30 overflow-hidden py-1 flex items-center relative select-none">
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
                        <div className="flex items-center">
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
