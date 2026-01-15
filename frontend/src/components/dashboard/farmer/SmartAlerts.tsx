"use client";

import Link from "next/link";

interface Alert {
    id: number;
    type: 'trend' | 'warning' | 'info';
    message: string;
    icon: string;
    link?: string;
    linkText?: string;
}

const MOCK_ALERTS: Alert[] = [
    {
        id: 1,
        type: 'trend',
        message: "Tomato prices rising in your area 📈",
        icon: "💰",
        link: "/dashboard/prices",
        linkText: "Check Rates"
    },
    {
        id: 2,
        type: 'warning',
        message: "Low stock on Onion – update listing",
        icon: "⚠️",
        link: "/dashboard/listings",
        linkText: "Update Stock"
    },
    {
        id: 3,
        type: 'info',
        message: "2 orders pending acceptance",
        icon: "📦",
        link: "/dashboard/orders",
        linkText: "View Orders"
    }
];

export default function SmartAlerts() {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    🔔 Alerts & Suggestions
                </h2>
            </div>

            <div className="divide-y divide-gray-100">
                {MOCK_ALERTS.map((alert) => (
                    <div key={alert.id} className={`p-4 flex items-start gap-3 transition-colors ${alert.type === 'trend' ? 'bg-green-50/30 hover:bg-green-50/60' :
                            alert.type === 'warning' ? 'bg-orange-50/30 hover:bg-orange-50/60' :
                                'bg-blue-50/30 hover:bg-blue-50/60'
                        }`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-lg ${alert.type === 'trend' ? 'bg-green-100 text-green-600' :
                                alert.type === 'warning' ? 'bg-orange-100 text-orange-600' :
                                    'bg-blue-100 text-blue-600'
                            }`}>
                            {alert.icon}
                        </div>
                        <div className="flex-1">
                            <p className="font-bold text-gray-800 text-sm mb-1">{alert.message}</p>
                            {alert.link && (
                                <Link
                                    href={alert.link}
                                    className={`text-xs font-bold hover:underline flex items-center gap-1 ${alert.type === 'trend' ? 'text-green-600' :
                                            alert.type === 'warning' ? 'text-orange-600' :
                                                'text-blue-600'
                                        }`}
                                >
                                    {alert.linkText} →
                                </Link>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
