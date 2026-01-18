"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface FloatingDockProps {
    isVisible: boolean;
}

export default function FloatingDock({ isVisible }: FloatingDockProps) {
    const pathname = usePathname();

    // Hide on signup and login pages
    const isHidden = pathname.startsWith('/signup') || pathname.startsWith('/login');

    return (
        <div
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${isVisible && !isHidden ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"
                }`}
        >
            <div className="flex items-center gap-1 p-1.5 bg-black/80 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl shadow-black/20">

                {/* Navigation Links */}
                <div className="flex items-center">
                    <DockLink href="/" isActive={pathname === '/'} icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />} label="Home" />
                    <DockLink href="/sellers" isActive={pathname === '/sellers'} icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />} label="Sellers" />
                    <DockLink href="/buyers" isActive={pathname === '/buyers'} icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />} label="Buyers" />
                    <DockLink href="/market-prices" isActive={pathname === '/market-prices'} icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />} label="Prices" />
                    <DockLink href="/news" isActive={pathname === '/news'} icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />} label="News" />
                </div>

            </div>
        </div>
    );
}

function DockLink({ href, icon, label, isActive }: { href: string; icon: React.ReactNode; label: string; isActive: boolean }) {
    return (
        <Link
            href={href}
            className={`group flex flex-col items-center justify-center p-2.5 rounded-full transition-all relative ${isActive ? 'bg-white/20 text-green-400 scale-110 shadow-lg shadow-green-500/20' : 'hover:bg-white/10 text-gray-400 hover:text-white'}`}
        >
            <svg className={`w-5 h-5 transition-colors ${isActive ? 'text-green-400' : 'text-gray-400 group-hover:text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {icon}
            </svg>
        </Link>
    );
}
