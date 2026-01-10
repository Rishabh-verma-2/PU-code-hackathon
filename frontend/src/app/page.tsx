"use client";


import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import RevealOnScroll from "../components/RevealOnScroll";
import Footer from "@/components/Footer";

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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start lg:items-center">

          {/* Left Content */}
          <div className="col-start-1 row-start-1 z-10 space-y-6 lg:space-y-8 max-w-2xl mx-auto lg:mx-0 text-center lg:text-left lg:col-auto lg:row-auto lg:z-auto pt-4 sm:pt-8 lg:pt-0">
            <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-green-950 leading-tight lg:leading-[1.1] tracking-tight animate-slide-up">
              Smart selling & buying of crops <br className="hidden lg:block" />
              <span className="text-green-600 block mt-2 lg:inline lg:mt-0">based on price, quality & location</span>
            </h1>

            {/* <p className="text-base lg:text-lg text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0 animate-slide-up delay-200">
              A single platform where farmers sell better<br className="hidden lg:block" /> and buyers purchase directly without middlemen.
            </p> */}

            {/* Desktop Buttons */}
            <div className="hidden lg:flex flex-col sm:flex-row gap-3 pt-2 lg:pt-4 animate-slide-up delay-300">
              <Link href="/signup/farmer" className="w-full sm:w-auto">
                <button className="w-full px-6 py-3.5 lg:px-8 lg:py-4 bg-green-600 hover:bg-green-700 text-white text-base lg:text-lg font-bold rounded-full shadow-lg hover:shadow-green-200 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                  Continue as Farmer
                </button>
              </Link>

              <Link href="/signup/buyer" className="w-full sm:w-auto">
                <button className="w-full px-6 py-3.5 lg:px-8 lg:py-4 bg-green-800 hover:bg-green-900 text-white text-base lg:text-lg font-bold rounded-full shadow-lg hover:shadow-green-200 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                  Continue as Buyer
                </button>
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-start-1 row-start-1 z-0 relative animate-pop-in delay-200 lg:col-auto lg:row-auto lg:z-auto opacity-50 sm:opacity-75 lg:opacity-100 mt-20 lg:mt-0">
            <div className="absolute -inset-4 bg-green-50 rounded-full blur-3xl opacity-60 -z-10"></div>
            <Image
              src="/hero-illustration-v3.png"
              alt="Farmer using app"
              width={500}
              height={500}
              className="w-full h-auto max-w-lg mx-auto"
              priority
            />
          </div>

          {/* Mobile Buttons (Below Image) */}
          <div className="flex lg:hidden flex-row gap-3 pt-4 w-full animate-slide-up delay-300">
            <Link href="/signup/farmer" className="flex-1">
              <button className="w-full px-4 py-4 bg-green-600 hover:bg-green-700 text-white text-base font-bold rounded-2xl shadow-lg hover:shadow-green-200 transition-all flex items-center justify-center gap-2">
                Continue as Farmer
              </button>
            </Link>

            <Link href="/signup/buyer" className="flex-1">
              <button className="w-full px-4 py-4 bg-green-800 hover:bg-green-900 text-white text-base font-bold rounded-2xl shadow-lg hover:shadow-green-200 transition-all flex items-center justify-center gap-2">
                Continue as Buyer
              </button>
            </Link>
          </div>

        </div>
      </main>

      {/* USER ROLE CARDS SECTION */}
      <section className="py-12 bg-white px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <RevealOnScroll>
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">

            {/* Farmer Card */}
            <div className="bg-green-50/50 p-8 rounded-3xl border border-green-100 shadow-sm hover:shadow-md transition-all">
              <h3 className="text-2xl font-bold text-green-800 mb-6 flex items-center gap-3">
                <span className="p-2 bg-green-200 rounded-lg">👨‍🌾</span>
                For Farmers
              </h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-gray-700 font-medium text-lg">
                  <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center text-white text-xs">✔</div>
                  Check live mandi prices
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-medium text-lg">
                  <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center text-white text-xs">✔</div>
                  Get demand insights
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-medium text-lg">
                  <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center text-white text-xs">✔</div>
                  Sell at the best time
                </li>
              </ul>
            </div>

            {/* Buyer Card */}
            <div className="bg-blue-50/50 p-8 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-all">
              <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center gap-3">
                <span className="p-2 bg-blue-200 rounded-lg">🛒</span>
                For Buyers
              </h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-gray-700 font-medium text-lg">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs">✔</div>
                  Discover crops nearby
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-medium text-lg">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs">✔</div>
                  Compare prices
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-medium text-lg">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs">✔</div>
                  Buy directly from farmers
                </li>
              </ul>
            </div>

          </div>
        </RevealOnScroll>
      </section>

      {/* TRUST SECTION ("Why SmartFasal?") */}
      <section id="trust-section" className="py-16 bg-green-900 text-white px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-extrabold mb-10">Why SmartFasal?</h2>

            <div className="grid md:grid-cols-3 gap-8 text-lg font-medium">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-700 flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <p>Real-time mandi prices from multiple sources</p>
              </div>

              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-700 flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                </div>
                <p>No middlemen, direct farmer–buyer connection</p>
              </div>

              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-700 flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <p>Built for Indian farmers & buyers (local + simple)</p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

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

      {/* BOTTOM CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-green-50/50">
        <RevealOnScroll>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-extrabold text-green-900 mb-8 leading-tight">
              Ready to trade crops the smart way?
            </h2>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/signup/farmer" className="w-full sm:w-auto">
                <button className="w-full px-8 py-4 bg-green-600 hover:bg-green-700 text-white text-lg font-bold rounded-full shadow-lg hover:shadow-green-200 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                  Continue as Farmer
                </button>
              </Link>

              <Link href="/signup/buyer" className="w-full sm:w-auto">
                <button className="w-full px-8 py-4 bg-green-800 hover:bg-green-900 text-white text-lg font-bold rounded-full shadow-lg hover:shadow-green-200 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                  Continue as Buyer
                </button>
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* FOOTER */}
      <Footer />

      {/* Background Decor */}
      <div className="fixed top-0 right-0 -z-10 w-1/3 h-full bg-gradient-to-l from-green-50/50 to-transparent pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 -z-10 w-96 max-w-full h-96 bg-green-50/30 rounded-full blur-3xl pointer-events-none"></div>

    </div >
  );
}
