"use client";

interface CropPriceRowProps {
    name: string;
    price: string;
    unit?: string;
    trend: 'up' | 'down' | 'stable';
    change?: number; // Added change percentage
    location?: string; // Added location
    updatedAt: string;
    onClick?: () => void;
}

export default function CropPriceRow({ name, price, unit = 'quintal', trend, change, location, updatedAt, onClick }: CropPriceRowProps) {
    // Generate mock change if not provided, based on trend
    const displayChange = change || (trend === 'up' ? 1.2 : trend === 'down' ? -0.8 : 0);
    const isPositive = trend === 'up' || displayChange >= 0;

    return (
        <div
            onClick={onClick}
            className="flex items-center justify-between p-3 border-b border-gray-100 last:border-0 hover:bg-blue-50/50 transition-colors cursor-pointer group"
        >
            <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {name[0]}
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 leading-tight group-hover:text-blue-700 transition-colors">{name}</h3>
                    <div className="flex flex-col">
                        <p className="text-[10px] text-gray-500 font-medium">Updated {updatedAt}</p>
                        {location && (
                            <div className="flex items-center gap-1 mt-0.5 text-xs text-blue-600 font-medium bg-blue-50 px-1.5 py-0.5 rounded-md w-fit">
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                <span>{location}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-end gap-1">
                {/* Price Box matching Ticker style (adapted for light mode) */}
                <span className="font-mono font-medium text-sm bg-gray-100 px-2 py-0.5 rounded border border-gray-200 text-gray-900">
                    ₹{price} <span className="text-[10px] text-gray-500">/{unit}</span>
                </span>

                {/* Trend Indicator matching Ticker style */}
                <div className={`flex items-center gap-1 font-bold text-xs ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                    <span>
                        {isPositive ? (
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z" /></svg>
                        ) : (
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z" /></svg>
                        )}
                    </span>
                    <span>{Math.abs(displayChange)}%</span>
                </div>
            </div>
        </div>
    );
}
