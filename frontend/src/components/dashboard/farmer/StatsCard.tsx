"use client";

interface StatsCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
    trend?: string;
    trendUp?: boolean;
}

export default function StatsCard({ title, value, icon, trend, trendUp }: StatsCardProps) {
    return (
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-wide">{title}</p>
                <h3 className="text-2xl font-extrabold text-gray-900 mt-1">{value}</h3>
                {trend && (
                    <p className={`text-xs font-bold mt-1 ${trendUp ? 'text-green-600' : 'text-red-500'}`}>
                        {trendUp ? '↑' : '↓'} {trend}
                    </p>
                )}
            </div>
            <div className={`p-3 rounded-full ${trendUp !== false ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {icon}
            </div>
        </div>
    );
}
