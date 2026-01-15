"use client";

import Link from "next/link";

interface QuickActionProps {
    title: string;
    icon: React.ReactNode;
    color: "green" | "blue" | "orange" | "purple";
    href: string;
    description?: string;
}

const colorMap = {
    green: "bg-green-50 text-green-700 border-green-100 hover:bg-green-100 hover:border-green-300",
    blue: "bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100 hover:border-blue-300",
    orange: "bg-orange-50 text-orange-700 border-orange-100 hover:bg-orange-100 hover:border-orange-300",
    purple: "bg-purple-50 text-purple-700 border-purple-100 hover:bg-purple-100 hover:border-purple-300",
};

export default function QuickAction({ title, icon, color, href, description }: QuickActionProps) {
    return (
        <Link
            href={href}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-300 active:scale-95 ${colorMap[color]}`}
        >
            <div className="w-12 h-12 mb-3 bg-white rounded-full flex items-center justify-center shadow-sm text-2xl">
                {icon}
            </div>
            <h3 className="font-bold text-lg text-center">{title}</h3>
            {description && <p className="text-xs opacity-80 mt-1 font-medium">{description}</p>}
        </Link>
    );
}
