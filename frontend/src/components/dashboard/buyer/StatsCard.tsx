"use client";

interface StatsCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
    trend?: string;
    trendUp?: boolean; // If true, green/up arrow. If false/undefined, neutral or specific handling.
    color?: string; // Allow overriding color theme
    inlineTrend?: boolean; // If true, trend appears next to value
    onClick?: () => void; // Optional click handler
}

export default function StatsCard({ title, value, icon, trend, trendUp, color = "blue", inlineTrend = false, onClick, className = "" }: StatsCardProps & { className?: string }) {
    // Determine color classes based on props or default to blue
    const bgClass = color === "green" ? "bg-green-50" : "bg-blue-50";
    const textClass = color === "green" ? "text-green-600" : "text-blue-600";
    const trendColorClass = trendUp ? "text-green-600" : "text-blue-600"; // Positive is green, neutral/info is blue for buyer

    return (
        <div
            onClick={onClick}
            className={`bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between ${onClick || className.includes('cursor-pointer') ? 'cursor-pointer hover:shadow-md transition-shadow' : ''} ${className}`}
        >
            <div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-wide">{title}</p>
                <div className={`mt-1 ${inlineTrend ? 'flex items-baseline gap-4' : ''}`}>
                    <h3 className="text-2xl font-extrabold text-gray-900">{value}</h3>
                    {trend && (
                        <p className={`text-xs font-bold ${!inlineTrend ? 'mt-1' : ''} ${trendColorClass}`}>
                            {trend}
                        </p>
                    )}
                </div>
            </div>
            <div className={`p-3 rounded-full ${bgClass} ${textClass}`}>
                {icon}
            </div>
        </div>
    );
}
