"use client";


import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import RevealOnScroll from "../components/RevealOnScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-white text-gray-900 font-sans overflow-x-hidden w-full`}>


      {/* HERO SECTION */}
      <main className="pt-24 pb-12 lg:pt-24 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8 max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-green-950 leading-tight lg:leading-[1.1] tracking-tight animate-slide-up">
              Get Fair Crop Prices. <br className="hidden lg:block" />
              <span className="text-green-600 block mt-2 lg:inline lg:mt-0">No Middlemen.</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0 animate-slide-up delay-200">
              Real-time mandi prices, demand insights, and smart selling tools for Indian farmers.
            </p>

            {/* Desktop Buttons */}
            <div className="hidden lg:flex flex-col sm:flex-row gap-3 pt-2 lg:pt-4 animate-slide-up delay-300">
              <Link href="/login" className="w-full sm:w-auto">
                <button className="w-full px-6 py-3.5 lg:px-8 lg:py-4 bg-green-600 hover:bg-green-700 text-white text-base lg:text-lg font-bold rounded-full shadow-lg hover:shadow-green-200 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                  Check Live Prices
                </button>
              </Link>

              <button className="w-full sm:w-auto px-6 py-3.5 lg:px-8 lg:py-4 bg-white border-2 border-green-100 hover:border-green-600 text-green-700 hover:text-green-800 text-base lg:text-lg font-bold rounded-full transition-all flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
                Sell Smarter
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-pop-in delay-200">
            <div className="absolute -inset-4 bg-green-50 rounded-full blur-3xl opacity-60 -z-10"></div>
            <Image
              src="/hero-illustration-v3.png"
              alt="Farmer using app"
              width={600}
              height={600}
              className="w-full h-auto"
              priority
            />
          </div>

          {/* Mobile Buttons (Below Image) */}
          <div className="flex lg:hidden flex-col gap-3 pt-4 w-full animate-slide-up delay-300">
            <Link href="/login" className="w-full">
              <button className="w-full px-6 py-4 bg-green-600 hover:bg-green-700 text-white text-lg font-bold rounded-full shadow-lg hover:shadow-green-200 transition-all flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                Check Live Prices
              </button>
            </Link>

            <button className="w-full px-6 py-4 bg-white border-2 border-green-100 hover:border-green-600 text-green-700 hover:text-green-800 text-lg font-bold rounded-full transition-all flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
              Sell Smarter
            </button>
          </div>

        </div>
      </main>

      {/* PROBLEM SECTION */}
      <section className="py-20 bg-gray-50/50 px-4 sm:px-6 lg:px-4">
        <RevealOnScroll>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-16">
              The Challenges of Selling Crops Today
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              {/* Card 1 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center mb-6 text-white shadow-lg shadow-green-100 transform group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Middlemen Take the Profit</h3>
                <p className="text-gray-600 leading-relaxed font-medium">
                  Farmers lose 30–50% margins due to lack of price transparency.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center mb-6 text-white shadow-lg shadow-green-100 transform group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Delayed Mandi Prices</h3>
                <p className="text-gray-600 leading-relaxed font-medium">
                  APMC prices update 4–8 hours late, making farmers sell blindly.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center mb-6 text-white shadow-lg shadow-green-100 transform group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">No Negotiation Power</h3>
                <p className="text-gray-600 leading-relaxed font-medium">
                  Small farmers are forced to sell quickly after harvest.
                </p>
              </div>

            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* SOLUTION SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

            {/* Left Image */}
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-4 bg-green-50 rounded-full blur-3xl opacity-60 -z-10"></div>
              <Image
                src="/solution-illustration.png"
                alt="Feature rich app interface"
                width={500}
                height={600}
                className="w-full max-w-md mx-auto h-auto drop-shadow-2xl rounded-3xl border-4 border-white"
              />
            </div>

            {/* Right Content */}
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                Your Smart Partner for Selling Crops
              </h2>

              <ul className="space-y-6">
                {[
                  "Live crop prices across nearby mandis",
                  "Demand & supply insights",
                  "Best time & place to sell crops",
                  "Fair price suggestions"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-4 text-lg md:text-xl text-gray-700 font-medium">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </RevealOnScroll>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 bg-green-50/30 px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-16">
              Everything You Need to Sell Better
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* Feature 1: Live Mandi Prices (Shop + Graph) */}
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-start gap-6 border border-green-100">
                <div className="flex-shrink-0 w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 9l-3 3-2-2-2 2" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 5V9h-4" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Live Mandi Prices</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Real-time prices from multiple markets so you never sell for less.
                  </p>
                </div>
              </div>

              {/* Feature 2: Smart Price Alerts (Bell/Alert) */}
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-start gap-6 border border-green-100">
                <div className="flex-shrink-0 w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 8l-2-2m2 2l2-2" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Price Alerts</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Get notified instantly when crop prices rise in your preferred mandis.
                  </p>
                </div>
              </div>

              {/* Feature 3: Crop Demand Trends (Plant + Graph) */}
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-start gap-6 border border-green-100">
                <div className="flex-shrink-0 w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 14l3-3m0 0l-3-3m3 3H12" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Crop Demand Trends</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Know what buyers want and plan your harvest for maximum profit.
                  </p>
                </div>
              </div>

              {/* Feature 4: Simple Farmer Interface (Farmer/User) */}
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-start gap-6 border border-green-100">
                <div className="flex-shrink-0 w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 18a5 5 0 005-5v-1a5 5 0 00-10 0v1a5 5 0 005 5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Simple Farmer Interface</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Designed for easy use in local languages, suitable for everyone.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-16">
              How It Works
            </h2>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">

              {/* Connector Line (Desktop) */}
              <div className="hidden md:block absolute top-[180px] left-[16%] right-[16%] h-0.5 border-t-2 border-dashed border-green-200 -z-10"></div>

              {/* Step 1 */}
              <div className="flex flex-col items-center text-center relative">
                <div className="w-12 h-12 rounded-full bg-green-600 text-white text-xl font-bold flex items-center justify-center mb-6 shadow-lg shadow-green-200">
                  1
                </div>
                <div className="h-48 flex items-end justify-center mb-6">
                  <svg className="w-32 h-32 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 18v-5m0 0V9m0 4l-3-3m3 3l3-3m-6-8h6a2 2 0 012 2v14a2 2 0 01-2 2H9a2 2 0 01-2-2V4a2 2 0 012-2z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 22H7a2 2 0 01-2-2v-2" />
                    <circle cx="12" cy="11" r="3" strokeWidth="1.5" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11V9" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Select your crop <br />and location</h3>
                <p className="text-gray-600 leading-relaxed max-w-xs mx-auto">
                  Tell us what you grow and where you are.
                </p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center text-center relative">
                <div className="w-12 h-12 rounded-full bg-green-600 text-white text-xl font-bold flex items-center justify-center mb-6 shadow-lg shadow-green-200">
                  2
                </div>
                <div className="h-48 flex items-end justify-center mb-6">
                  <svg className="w-32 h-32 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <rect x="6" y="2" width="12" height="20" rx="2" strokeWidth="1.5" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 16h6M9 12l2-2 4 4" />
                    <circle cx="12" cy="18" r="1" fill="currentColor" />
                    <text x="9" y="8" fontSize="6" fontWeight="bold" fill="currentColor">₹</text>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">View live prices <br />and demand</h3>
                <p className="text-gray-600 leading-relaxed max-w-xs mx-auto">
                  See current market rates and buyer needs.
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center text-center relative">
                <div className="w-12 h-12 rounded-full bg-green-600 text-white text-xl font-bold flex items-center justify-center mb-6 shadow-lg shadow-green-200">
                  3
                </div>
                <div className="h-48 flex items-end justify-center mb-6">
                  <svg className="w-32 h-32 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    <rect x="2" y="2" width="8" height="6" rx="1" transform="translate(14 2)" strokeWidth="1.5" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Decide when and <br />where to sell</h3>
                <p className="text-gray-600 leading-relaxed max-w-xs mx-auto">
                  Choose the best time and mandi for profit.
                </p>
              </div>

            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* FOOTER */}
      <footer className="bg-green-950 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

            {/* Brand */}
            <div className="md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-green-700 font-bold text-xl">
                  S
                </div>
                <span className="text-xl font-bold">SmartFasal</span>
              </Link>
              <p className="text-green-200 text-sm leading-relaxed">
                Empowering Indian farmers with real-time data, fair prices, and direct market access.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-green-200 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">How It Works</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Testimonials</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-lg font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-green-200 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            {/* Socials / Contact */}
            <div>
              <h4 className="text-lg font-bold mb-4">Contact</h4>
              <p className="text-green-200 text-sm mb-2">support@smartfasal.com</p>
              <p className="text-green-200 text-sm mb-4">+91 98765 43210</p>
              <div className="flex gap-4">
                {/* Social Icons */}
                <a href="#" className="w-8 h-8 rounded-full bg-green-900 flex items-center justify-center hover:bg-green-800 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-green-900 flex items-center justify-center hover:bg-green-800 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                </a>
              </div>
            </div>

          </div>

          <div className="border-t border-green-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-green-300 text-sm">
              © 2025 SmartFasal. All rights reserved.
            </p>
            <p className="text-green-300 text-sm flex items-center gap-2">
              Made with <span className="text-red-400">♥</span> for Indian Farmers.
            </p>
          </div>
        </div>
      </footer>

      {/* Background Decor */}
      <div className="fixed top-0 right-0 -z-10 w-1/3 h-full bg-gradient-to-l from-green-50/50 to-transparent pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 -z-10 w-96 max-w-full h-96 bg-green-50/30 rounded-full blur-3xl pointer-events-none"></div>

    </div >
  );
}
