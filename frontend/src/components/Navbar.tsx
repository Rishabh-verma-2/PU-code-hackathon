"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    // UI-only state for language toggle
    const [language, setLanguage] = useState<'en' | 'hi'>('en');

    // Notification State
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'Bid Received', message: 'Buyer Raj has bid ₹2,500/qt for your Wheat.', time: '2 mins ago', read: false },
        { id: 2, title: 'Price Alert', message: 'Onion prices in Pune Mandi up by 10%.', time: '1 hr ago', read: false }
    ]);
    // const [notifications, setNotifications] = useState([]); // Use this to test empty state

    const unreadCount = notifications.filter(n => !n.read).length;

    const pathname = usePathname();
    const isDashboard = pathname?.startsWith('/dashboard');

    const isNotificationsPage = pathname === '/dashboard/notifications';
    const isPricesPage = pathname === '/dashboard/prices';
    const isProfilePage = pathname === '/dashboard/profile';
    const isListingsPage = pathname === '/dashboard/listings';
    const isNewsPage = pathname === '/dashboard/news';
    const shouldHideLocation = isNotificationsPage || isPricesPage || isProfilePage || isListingsPage || isNewsPage;

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'hi' : 'en');
    };

    const handleNotificationClick = () => {
        setNotificationsOpen(!notificationsOpen);
        // Optional: Mark as read logic could go here
    };

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
        // Only prevent default and scroll smoothly if we are on the home page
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

    const [visible, setVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const controlNavbar = () => {
            if (typeof window !== 'undefined') {
                if (window.scrollY > lastScrollY && window.scrollY > 100) { // Scroll Down & past 100px
                    setVisible(false);
                } else { // Scroll Up
                    setVisible(true);
                }
                setLastScrollY(window.scrollY);
            }
        };

        window.addEventListener('scroll', controlNavbar);
        return () => window.removeEventListener('scroll', controlNavbar);
    }, [lastScrollY]);

    return (
        <div className={`fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 transition-transform duration-300 ${visible ? 'translate-y-0' : '-translate-y-full'}`}>
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Link href={isDashboard ? "/dashboard" : "/"} className="flex items-center gap-2">
                        <Image
                            src="/logo.png"
                            alt="SmartFasal Logo"
                            width={40}
                            height={40}
                            className="object-contain"
                        />
                        <span className="text-xl font-bold text-green-800 tracking-tight">SmartFasal   (MVP)</span>
                    </Link>
                </div>

                {/* Center Content for Dashboard */}
                {isDashboard && !shouldHideLocation && (
                    <div className="hidden md:flex items-center gap-2 bg-green-50 px-4 py-2 rounded-full border border-green-100">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        <span className="text-sm font-semibold text-green-800">Pune, Maharashtra</span>
                        <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                )}

                {/* Right Content */}
                {isDashboard ? (
                    <div className="flex items-center gap-4 relative">
                        {/* Notifications */}
                        <button
                            onClick={handleNotificationClick}
                            className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-600 hover:text-green-600 hover:border-green-200 transition-colors relative"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                            </svg>
                            {unreadCount > 0 && (
                                <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                            )}
                        </button>

                        {/* Notification Dropdown */}
                        {notificationsOpen && (
                            <div className="absolute top-12 right-0 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 animation-fade-in-up">
                                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                                    <h3 className="font-bold text-gray-900">Notifications</h3>
                                    {unreadCount > 0 && <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full">{unreadCount} New</span>}
                                </div>
                                <div className="max-h-80 overflow-y-auto">
                                    {notifications.length > 0 ? (
                                        notifications.map((notif) => (
                                            <div key={notif.id} className="p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer last:border-0">
                                                <div className="flex justify-between items-start mb-1">
                                                    <h4 className="font-semibold text-sm text-gray-800">{notif.title}</h4>
                                                    <span className="text-[10px] text-gray-400">{notif.time}</span>
                                                </div>
                                                <p className="text-xs text-gray-500 leading-relaxed">{notif.message}</p>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-8 text-center text-gray-400 flex flex-col items-center">
                                            <svg className="w-12 h-12 mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                                            <p className="text-sm font-medium">No new notifications</p>
                                        </div>
                                    )}
                                </div>
                                <Link
                                    href="/dashboard/notifications"
                                    onClick={() => setNotificationsOpen(false)}
                                    className="block w-full py-3 text-center text-xs font-bold text-green-700 hover:bg-green-50 transition-colors border-t border-gray-100 uppercase tracking-wide"
                                >
                                    View All
                                </Link>
                            </div>
                        )}

                        {/* Profile Button (Desktop Only) */}
                        <Link
                            href="/dashboard/profile"
                            className="hidden md:flex w-10 h-10 rounded-full bg-white border border-gray-100 items-center justify-center text-gray-600 hover:text-green-600 hover:border-green-200 transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                        </Link>
                    </div>
                ) : (
                    <>
                        {/* Desktop Nav for Landing */}
                        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600">
                            <Link href="/" onClick={(e) => handleScroll(e, '/')} className="hover:text-green-600 transition-colors">Home</Link>
                            <Link href="/how-it-works" className="hover:text-green-600 transition-colors">How it Works</Link>
                            <Link href="/#trust-section" onClick={(e) => handleScroll(e, '/#trust-section')} className="hover:text-green-600 transition-colors">Features</Link>
                            <Link href="/#footer" onClick={(e) => handleScroll(e, '/#footer')} className="hover:text-green-600 transition-colors">Contact</Link>

                            {/* Visual Language Toggle */}
                            <button
                                onClick={toggleLanguage}
                                className="flex items-center gap-1 px-3 py-1 rounded-full border border-gray-200 hover:border-green-600 hover:text-green-700 transition-all text-sm font-bold"
                            >
                                <span>{language === 'en' ? '🇺🇸 EN' : '🇮🇳 HI'}</span>
                            </button>

                            <Link href="/login" className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded-full transition-all shadow-md hover:shadow-green-200">
                                Login
                            </Link>
                        </nav>

                        {/* Mobile Menu Button - shows for both but items differ */}
                        <button
                            className="md:hidden text-gray-600"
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
                    </>
                )}
            </div>

            {/* Mobile Location Bar (Dashboard Only) */}
            {isDashboard && !shouldHideLocation && (
                <div className="md:hidden w-full bg-green-50 border-t border-green-100 py-2 flex items-center justify-center gap-2 text-sm font-semibold text-green-800">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    Pune, Maharashtra
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
            )}

            {/* Mobile Nav */}
            <div className={`md:hidden absolute top-20 left-0 w-full bg-white border-t border-gray-100 p-6 flex flex-col gap-4 shadow-lg transition-all duration-300 ease-in-out transform origin-top ${mobileMenuOpen
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 -translate-y-4 invisible pointer-events-none"
                }`}>
                {isDashboard ? (
                    <>
                        <div className="flex items-center gap-2 text-green-800 font-medium">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            Pune, Maharashtra
                        </div>
                        <hr className="border-gray-100" />
                        <button className="text-left font-medium text-gray-600">My Profile</button>
                        <button className="text-left font-medium text-red-600">Logout</button>
                    </>
                ) : (
                    <>
                        <Link href="/" className="text-gray-600 hover:text-green-600 font-medium" onClick={(e) => { setMobileMenuOpen(false); handleScroll(e, '/'); }}>Home</Link>
                        <Link href="/how-it-works" className="text-gray-600 hover:text-green-600 font-medium" onClick={() => setMobileMenuOpen(false)}>How it Works</Link>
                        <Link href="/#trust-section" className="text-gray-600 hover:text-green-600 font-medium" onClick={(e) => { setMobileMenuOpen(false); handleScroll(e, '/#trust-section'); }}>Features</Link>
                        <Link href="/#footer" className="text-gray-600 hover:text-green-600 font-medium" onClick={(e) => { setMobileMenuOpen(false); handleScroll(e, '/#footer'); }}>Contact</Link>

                        <button onClick={toggleLanguage} className="text-left font-medium text-gray-600 flex items-center gap-2">
                            <span>Change Language:</span>
                            <span className="font-bold text-green-700">{language === 'en' ? '🇺🇸 EN' : '🇮🇳 HI'}</span>
                        </button>

                        <Link href="/login" className="text-green-700 font-bold hover:text-green-800" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                    </>
                )}
            </div>
        </div>
    );
}
