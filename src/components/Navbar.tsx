"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Image
                        src="/logo.png"
                        alt="SmartFasal Logo"
                        width={40}
                        height={40}
                        className="object-contain"
                    />
                    <span className="text-xl font-bold text-green-800 tracking-tight">SmartFasal</span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600">
                    <Link href="#" className="hover:text-green-600 transition-colors">Home</Link>
                    <Link href="#how-it-works" className="hover:text-green-600 transition-colors">How it Works</Link>
                    <Link href="#features" className="hover:text-green-600 transition-colors">Features</Link>
                    <Link href="#contact" className="hover:text-green-600 transition-colors">Contact</Link>
                </nav>

                {/* Mobile Menu Button */}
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
            </div>

            {/* Mobile Nav */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 p-6 flex flex-col gap-4 shadow-lg">
                    <Link href="#" className="text-gray-600 hover:text-green-600 font-medium">Home</Link>
                    <Link href="#how-it-works" className="text-gray-600 hover:text-green-600 font-medium">How it Works</Link>
                    <Link href="#features" className="text-gray-600 hover:text-green-600 font-medium">Features</Link>
                    <Link href="#contact" className="text-gray-600 hover:text-green-600 font-medium">Contact</Link>
                </div>
            )}
        </header>
    );
}
