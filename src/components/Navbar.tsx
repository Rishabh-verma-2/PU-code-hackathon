"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const isDashboard = pathname?.startsWith('/dashboard');

    return (
        <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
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
                        <span className="text-xl font-bold text-green-800 tracking-tight">SmartFasal</span>
                    </Link>
                </div>

                {/* Center Content for Dashboard */}
                {isDashboard && (
                    <div className="hidden md:flex items-center gap-2 bg-green-50 px-4 py-2 rounded-full border border-green-100">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        <span className="text-sm font-semibold text-green-800">Pune, Maharashtra</span>
                        <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                )}

                {/* Right Content */}
                {isDashboard ? (
                    <div className="flex items-center gap-4">
                        {/* Language Toggle */}
                        <button className="hidden md:flex items-center gap-1 font-bold text-sm text-gray-600 hover:text-green-700 transition-colors">
                            <span>EN</span>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </button>

                        {/* Profile */}
                        <Link href="/dashboard/profile" className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold hover:bg-green-200 transition-colors">
                            KB
                        </Link>
                    </div>
                ) : (
                    <>
                        {/* Desktop Nav for Landing */}
                        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600">
                            <Link href="/" className="hover:text-green-600 transition-colors">Home</Link>
                            <Link href="/#how-it-works" className="hover:text-green-600 transition-colors">How it Works</Link>
                            <Link href="/#features" className="hover:text-green-600 transition-colors">Features</Link>
                            <Link href="/#contact" className="hover:text-green-600 transition-colors">Contact</Link>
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

            {/* Mobile Nav */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 p-6 flex flex-col gap-4 shadow-lg">
                    {isDashboard ? (
                        <>
                            <div className="flex items-center gap-2 text-green-800 font-medium">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                Pune, Maharashtra
                            </div>
                            <hr className="border-gray-100" />
                            <button className="text-left font-medium text-gray-600">Switch Language (EN/HI)</button>
                            <button className="text-left font-medium text-gray-600">My Profile</button>
                            <button className="text-left font-medium text-red-600">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link href="/" className="text-gray-600 hover:text-green-600 font-medium">Home</Link>
                            <Link href="/#how-it-works" className="text-gray-600 hover:text-green-600 font-medium">How it Works</Link>
                            <Link href="/#features" className="text-gray-600 hover:text-green-600 font-medium">Features</Link>
                            <Link href="/#contact" className="text-gray-600 hover:text-green-600 font-medium">Contact</Link>
                        </>
                    )}
                </div>
            )}
        </header>
    );
}
