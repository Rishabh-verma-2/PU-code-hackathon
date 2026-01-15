"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import PriceTicker from "./PriceTicker";
import FloatingDock from "./FloatingDock";

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [language, setLanguage] = useState<'en' | 'hi'>('en');
    const [dashboardSelectionOpen, setDashboardSelectionOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();

    const handleNavigation = (path: string) => {
        setDashboardSelectionOpen(false);
        router.push(path);
    };

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'hi' : 'en');
    };

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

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

    const handleDashboardClick = (e: React.MouseEvent) => {
        e.preventDefault();
        setDashboardSelectionOpen(true);
    };

    // Hide Navbar on specific routes (like dashboard)
    if (pathname.startsWith('/dashboard')) {
        return null;
    }

    return (
        <>
            <div className="fixed top-0 left-0 right-0 z-50">
                <div className={`bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300 ease-in-out ${scrolled ? 'py-0' : ''}`}>
                    <div className={`max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-12' : 'h-16 sm:h-20'}`}>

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
                            {/* Desktop Navigation Links (Swapped to Quick Links) */}
                            <nav className={`hidden md:flex items-center gap-6 font-medium text-gray-600 text-sm lg:text-base transition-all duration-300 ${scrolled ? 'opacity-0 pointer-events-none translate-y-[-10px] hidden' : 'opacity-100 translate-y-0'}`}>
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

                            {/* Dev Dashboard Button (Temporary) */}
                            <button onClick={handleDashboardClick} className="hidden md:block px-4 py-2.5 text-gray-600 hover:text-green-600 font-bold transition-colors">
                                Dashboard
                            </button>
                            <button onClick={handleDashboardClick} className="md:hidden text-sm font-bold text-gray-600 hover:text-green-600 mr-1">
                                Dash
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

                    <div className={`md:hidden w-full bg-white border-t border-gray-100 py-2 sm:py-3 overflow-x-auto scrollbar-hide transition-all duration-300 origin-top ${scrolled ? 'h-0 opacity-0 py-0 overflow-hidden' : 'h-auto opacity-100'}`}>
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-6 sm:gap-8 text-sm sm:text-base font-medium text-gray-600 whitespace-nowrap">
                            <Link href="/sellers" className="hover:text-green-600 transition-colors">Sellers</Link>
                            <Link href="/buyers" className="hover:text-green-600 transition-colors">Buyers</Link>
                            <Link href="/market-prices" className="hover:text-green-600 transition-colors">Mandi Prices</Link>
                            <Link href="/news" className="hover:text-green-600 transition-colors">Agri News</Link>
                        </div>
                    </div>
                </div>

                {pathname !== '/sellers' && pathname !== '/buyers' && pathname !== '/login' && !pathname.startsWith('/signup') && <PriceTicker />}

                <FloatingDock isVisible={scrolled} />

                {/* Mobile Menu Overlay */}
                <div
                    className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                    onClick={() => setMobileMenuOpen(false)}
                />

                {/* Menu Drawer (Slides from Left) */}
                <div className={`fixed top-0 left-0 bottom-0 w-[280px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    {/* Drawer Header */}
                    <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-green-50/50">
                        <div className="flex items-center gap-2">
                            <div className="relative w-8 h-8">
                                <Image
                                    src="/logo.png"
                                    alt="SmartFasal"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="font-bold text-green-800 text-lg">SmartFasal</span>
                        </div>
                        <button
                            onClick={() => setMobileMenuOpen(false)}
                            className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>

                    <div className="p-4 flex flex-col gap-2 overflow-y-auto h-[calc(100%-65px)]">
                        <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 p-3 text-gray-700 font-medium hover:text-green-700 hover:bg-green-50 rounded-xl transition-all">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                            Home
                        </Link>
                        <Link href="/how-it-works" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 p-3 text-gray-700 font-medium hover:text-green-700 hover:bg-green-50 rounded-xl transition-all">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            How it Works
                        </Link>
                        <Link href="/#trust-section" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 p-3 text-gray-700 font-medium hover:text-green-700 hover:bg-green-50 rounded-xl transition-all">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            Features
                        </Link>
                        <Link href="/#footer" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 p-3 text-gray-700 font-medium hover:text-green-700 hover:bg-green-50 rounded-xl transition-all">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                            Contact
                        </Link>

                        <div className="my-2 border-t border-gray-100"></div>

                        <button onClick={toggleLanguage} className="flex items-center justify-between w-full p-3 text-gray-700 font-medium hover:bg-green-50 rounded-xl transition-all">
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.204 8.599a4 4 0 01-.935-1.775l-9.976-.002M15 15h3.001M15 15V9m0 6a3 3 0 003 3H9m4.998-9H19.5m.002 0l2 2m-2-2l-2-2"></path></svg>
                                <span>Language</span>
                            </div>
                            <span className="font-bold text-green-700 bg-white border border-gray-200 px-2 py-0.5 rounded text-xs">{language === 'en' ? '🇺🇸 EN' : '🇮🇳 HI'}</span>
                        </button>

                        {/* Integrated Mobile Quick Links (Optional, if users want all nav in one place) */}
                        {/* We keep them there for now to match the user's specific request for just 'hamburger menu' sliding */}
                    </div>
                </div>
            </div>

            {/* Dashboard Selection Modal */}
            {dashboardSelectionOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animation-fade-in">
                    <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl relative animation-scale-up">
                        <button
                            onClick={() => setDashboardSelectionOpen(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-all"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>

                        <h3 className="text-2xl font-black text-gray-900 mb-6 text-center">Select Dashboard</h3>

                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => handleNavigation('/dashboard')}
                                className="group flex flex-col items-center gap-4 p-6 rounded-2xl border-2 border-gray-100 hover:border-green-500 hover:bg-green-50/50 transition-all cursor-pointer w-full"
                            >
                                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                                </div>
                                <span className="font-bold text-gray-800 text-lg group-hover:text-green-700">Farmer</span>
                            </button>

                            <button
                                onClick={() => handleNavigation('/dashboard/buyer')}
                                className="group flex flex-col items-center gap-4 p-6 rounded-2xl border-2 border-gray-100 hover:border-blue-500 hover:bg-blue-50/50 transition-all cursor-pointer w-full"
                            >
                                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                                </div>
                                <span className="font-bold text-gray-800 text-lg group-hover:text-blue-700">Buyer</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
