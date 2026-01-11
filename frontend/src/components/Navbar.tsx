"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import PriceTicker from "./PriceTicker";

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [language, setLanguage] = useState<'en' | 'hi'>('en');
    const pathname = usePathname();

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'hi' : 'en');
    };

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
        if (pathname === '/') {
            e.preventDefault();
            if (href === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                const targetId = href.replace('/#', '');
                const element = document.getElementById(targetId);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }
    };

    return (
        <div className="fixed top-0 left-0 right-0 z-50">
            <div className="bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">

                    {/* LEFT SECTION: Hamburger + Logo */}
                    <div className="flex items-center gap-1 md:gap-8">
                        {/* Hamburger (Visible on all screens) */}
                        <button
                            className="text-gray-700 p-1"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>

                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-1">
                            <Image
                                src="/logo.png"
                                alt="SmartFasal Logo"
                                width={32}
                                height={32}
                                className="object-contain sm:w-10 sm:h-10"
                            />
                            <span className="text-lg sm:text-xl font-bold text-green-800 tracking-tight">SmartFasal</span>
                        </Link>

                        {/* Desktop Navigation Links (Swapped to Quick Links) */}
                        <nav className="hidden md:flex items-center gap-6 font-medium text-gray-600 text-sm lg:text-base">
                            <Link href="/sellers" className="hover:text-green-600 transition-colors">Sellers</Link>
                            <Link href="/buyers" className="hover:text-green-600 transition-colors">Buyers</Link>
                            <Link href="/market-prices" className="hover:text-green-600 transition-colors">Mandi Prices</Link>
                            <Link href="/news" className="hover:text-green-600 transition-colors">Agri News</Link>
                        </nav>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="flex items-center gap-3 sm:gap-4">
                        {/* Language Toggle (Desktop Only) */}
                        <button
                            onClick={toggleLanguage}
                            className="hidden md:flex items-center gap-1 px-3 py-1 rounded-full border border-gray-200 hover:border-green-600 hover:text-green-700 transition-all text-sm font-bold"
                        >
                            <span>{language === 'en' ? '🇺🇸 EN' : '🇮🇳 HI'}</span>
                        </button>

                        {/* Desktop Login Button */}
                        <Link href="/login" className="hidden md:block px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-full transition-all shadow-md hover:shadow-green-200">
                            Login
                        </Link>

                        {/* Mobile Login Button (Visible on Right) */}
                        <Link href="/login" className="md:hidden flex items-center gap-1 text-green-700 font-bold text-sm bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path></svg>
                            <span>Login</span>
                        </Link>
                    </div>
                </div>

                <div className="md:hidden w-full bg-white border-t border-gray-100 py-2 sm:py-3 overflow-x-auto scrollbar-hide">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-6 sm:gap-8 text-sm sm:text-base font-medium text-gray-600 whitespace-nowrap">
                        <Link href="/sellers" className="hover:text-green-600 transition-colors">Sellers</Link>
                        <Link href="/buyers" className="hover:text-green-600 transition-colors">Buyers</Link>
                        <Link href="/market-prices" className="hover:text-green-600 transition-colors">Mandi Prices</Link>
                        <Link href="/news" className="hover:text-green-600 transition-colors">Agri News</Link>
                    </div>
                </div>
            </div>

            <PriceTicker />

            {/* Menu Dropdown (Visible on all screens when open) */}
            <div className={`absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-lg transition-all duration-300 origin-top transform ${mobileMenuOpen ? 'opacity-100 scale-y-100 visible' : 'opacity-0 scale-y-95 invisible'}`}>
                <div className="p-4 flex flex-col gap-4">
                    <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block p-2 text-gray-700 font-medium hover:text-green-600 hover:bg-green-50 rounded-lg">Home</Link>
                    <Link href="/how-it-works" onClick={() => setMobileMenuOpen(false)} className="block p-2 text-gray-700 font-medium hover:text-green-600 hover:bg-green-50 rounded-lg">How it Works</Link>
                    <Link href="/#trust-section" onClick={() => setMobileMenuOpen(false)} className="block p-2 text-gray-700 font-medium hover:text-green-600 hover:bg-green-50 rounded-lg">Features</Link>
                    <Link href="/#footer" onClick={() => setMobileMenuOpen(false)} className="block p-2 text-gray-700 font-medium hover:text-green-600 hover:bg-green-50 rounded-lg">Contact</Link>

                    <hr className="border-gray-100" />

                    <button onClick={toggleLanguage} className="flex items-center justify-between w-full p-2 text-gray-700 font-medium hover:bg-green-50 rounded-lg">
                        <span>Language</span>
                        <span className="font-bold text-green-700">{language === 'en' ? '🇺🇸 EN' : '🇮🇳 HI'}</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
