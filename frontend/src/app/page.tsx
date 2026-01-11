"use client";


import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import RevealOnScroll from "../components/RevealOnScroll";
import Footer from "@/components/Footer";
import ProblemSolution from "@/components/ProblemSolution";
import PopularCommodities from "@/components/PopularCommodities";
import ContactForm from "@/components/ContactForm";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      router.push(`/market-prices?product=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-white text-gray-900 font-sans overflow-x-hidden w-full`}>


      {/* HERO SECTION */}
      <main className="pt-44 pb-12 lg:pt-52 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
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
                <button className="w-full px-4 py-3.5 lg:px-8 lg:py-4 bg-green-600 hover:bg-green-700 text-white text-base lg:text-lg font-bold rounded-full shadow-lg hover:shadow-green-200 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                  Continue as Farmer
                </button>
              </Link>

              <Link href="/signup/buyer" className="w-full sm:w-auto">
                <button className="w-full px-6 py-3.5 lg:px-8 lg:py-4 bg-green-800 hover:bg-green-900 text-white text-base lg:text-lg font-bold rounded-full shadow-lg hover:shadow-green-200 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                  Continue as Buyer
                </button>
              </Link>
            </div>

            {/* Desktop Market Data Section */}
            <div className="hidden lg:block w-full max-w-4xl mt-8 animate-slide-up delay-300">
              <p className="text-base font-bold text-green-800 mb-3 uppercase tracking-wider pl-1">
                Explore market data
              </p>

              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search crop prices (e.g. Wheat, Onion, Soybean)"
                  className="w-full pl-10 pr-4 py-3.5 rounded-full border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800 placeholder-gray-400 transition-all font-medium"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearch}
                />
                <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>

              {/* Live Market Snapshot Header */}
              <div className="mt-8 mb-3">
                <h3 className="text-lg font-extrabold text-green-950 leading-tight">Live Market Snapshot</h3>
                {/* <p className="text-xs text-gray-500 font-medium">Updated crop prices</p> */}
              </div>

              <div className="grid lg:grid-cols-2 gap-4">
                {/* Top Crops Card */}
                <div className="bg-white/80 backdrop-blur-md border border-green-100 rounded-2xl p-6 shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-sm font-extrabold text-green-900 uppercase tracking-wide">Top Crops Today</h4>
                    <Link href="/market-prices" className="text-green-600 text-xs font-bold hover:underline flex items-center gap-1">
                      View All <span>&rarr;</span>
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    <div className="bg-green-50 p-3 rounded-xl text-center border border-green-100 flex justify-between items-center px-4">
                      <span className="text-sm font-semibold text-gray-800">Wheat</span>
                      <span className="text-sm text-green-700 font-bold whitespace-nowrap">₹2,450 <span className="text-green-600">↑</span></span>
                    </div>
                    <div className="bg-red-50 p-3 rounded-xl text-center border border-red-100 flex justify-between items-center px-4">
                      <span className="text-sm font-semibold text-gray-800">Onion</span>
                      <span className="text-sm text-red-700 font-bold whitespace-nowrap">₹1,980 <span className="text-red-600">↓</span></span>
                    </div>
                    <div className="bg-green-50 p-3 rounded-xl text-center border border-green-100 flex justify-between items-center px-4">
                      <span className="text-sm font-semibold text-gray-800">Soybean</span>
                      <span className="text-sm text-green-700 font-bold whitespace-nowrap">₹5,200 <span className="text-green-600">↑</span></span>
                    </div>
                  </div>
                </div>

                {/* Highlights Card */}
                <div className="bg-white/80 backdrop-blur-md border border-green-100 rounded-2xl p-6 shadow-sm">
                  <h4 className="text-sm font-extrabold text-green-900 uppercase tracking-wide mb-4">Today's Highlights</h4>
                  <ul className="text-sm text-gray-700 space-y-3 font-medium">
                    <li className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                      <span>Onion prices up by <span className="text-green-700 font-bold">6%</span> in Maharashtra</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                      <span>Soybean demand <span className="text-green-700 font-bold">rising</span> in MP</span>
                    </li>
                  </ul>
                </div>
              </div>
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
          <div className="flex lg:hidden flex-row gap-2 pt-4 w-full animate-slide-up delay-300">
            <Link href="/signup/farmer" className="flex-1">
              <button className="w-full px-2 py-3 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-2xl shadow-lg hover:shadow-green-200 transition-all flex items-center justify-center gap-1">
                Continue as Farmer
              </button>
            </Link>

            <Link href="/signup/buyer" className="flex-1">
              <button className="w-full px-2 py-3 bg-green-800 hover:bg-green-900 text-white text-sm font-bold rounded-2xl shadow-lg hover:shadow-green-200 transition-all flex items-center justify-center gap-1">
                Continue as Buyer
              </button>
            </Link>
          </div>

          {/* Mobile Market Data Section */}
          <div className="lg:hidden w-full mt-6 animate-slide-up delay-300 z-20">
            <p className="text-sm font-bold text-green-800 mb-2 uppercase tracking-wide pl-1">
              Explore market data
            </p>

            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search crop prices..."
                className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-300 bg-white/95 backdrop-blur-sm shadow-md focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800 placeholder-gray-400 font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearch}
              />
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>

            {/* Live Market Snapshot Header (Mobile) */}
            <div className="mt-8 mb-4">
              <h3 className="text-xl font-extrabold text-green-950 leading-tight">Live Market Snapshot</h3>
              {/* <p className="text-sm text-gray-500 font-medium mt-1">Updated crop prices</p> */}
            </div>

            {/* Top Crops Card (Mobile) */}
            <div className="bg-white/90 backdrop-blur-md border border-green-100 rounded-2xl p-5 shadow-sm mb-4">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-extrabold text-green-900 uppercase tracking-wide">Top Crops Today</h4>
                <Link href="/market-prices" className="text-green-600 text-xs font-bold hover:underline flex items-center gap-1">
                  View All <span>&rarr;</span>
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-green-50 p-3 rounded-xl text-center border border-green-100">
                  <span className="block text-sm font-semibold text-gray-800 mb-1">Wheat</span>
                  <span className="block text-sm text-green-700 font-bold whitespace-nowrap">₹2,450 <span className="text-green-600">↑</span></span>
                </div>
                <div className="bg-red-50 p-3 rounded-xl text-center border border-red-100">
                  <span className="block text-sm font-semibold text-gray-800 mb-1">Onion</span>
                  <span className="block text-sm text-red-700 font-bold whitespace-nowrap">₹1,980 <span className="text-red-600">↓</span></span>
                </div>
                <div className="bg-green-50 p-3 rounded-xl text-center border border-green-100">
                  <span className="block text-sm font-semibold text-gray-800 mb-1">Soybean</span>
                  <span className="block text-sm text-green-700 font-bold whitespace-nowrap">₹5,200 <span className="text-green-600">↑</span></span>
                </div>
              </div>
            </div>

            {/* Highlights Card (Mobile) */}
            <div className="bg-white/90 backdrop-blur-md border border-green-100 rounded-2xl p-5 shadow-sm">
              <h4 className="text-sm font-extrabold text-green-900 uppercase tracking-wide mb-4">Today's Highlights</h4>
              <ul className="text-sm text-gray-700 space-y-3 font-medium">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                  <span>Onion prices up by <span className="text-green-700 font-bold">6%</span> in Maharashtra</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></span>
                  <span>Soybean demand <span className="text-green-700 font-bold">rising</span> in MP</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </main>



      {/* POPULAR COMMODITIES SECTION */}
      <PopularCommodities />

      {/* PROBLEM + WHY SMARTFASAL SECTION */}
      <ProblemSolution />




      {/* CONTACT FORM SECTION */}
      <ContactForm />

      {/* FOOTER */}
      <Footer />

      {/* Background Decor */}
      <div className="fixed top-0 right-0 -z-10 w-1/3 h-full bg-linear-to-l from-green-50/50 to-transparent pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 -z-10 w-96 max-w-full h-96 bg-green-50/30 rounded-full blur-3xl pointer-events-none"></div>

    </div >
  );
}
