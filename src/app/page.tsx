"use client";

import { useState } from "react";
import Link from "next/link";

type Language = "en" | "hi";

const translations = {
  en: {
    heroTitle: "Farmer-Copilot",
    heroTagline: "Know the Right Price. Sell at the Right Time.",
    heroDesc: "A simple platform that helps Indian farmers see real mandi prices and avoid middlemen.",
    checkPrices: "Check Crop Prices",
    builtFor: "Built for Indian farmers 🇮🇳",

    problemTitle: "The Problem Farmers Face Today",
    problem1Title: "Delayed Payment",
    problem1Desc: "Crop prices shown in mandis are often delayed.",
    problem2Title: "High Middlemen Margin",
    problem2Desc: "Middlemen often take a 30–50% margin.",
    problem3Title: "Pressure Selling",
    problem3Desc: "Farmers sell under pressure within 2–3 days.",
    problem4Title: "No Price Clarity",
    problem4Desc: "No clear information to negotiate fair prices.",

    solutionTitle1: "How Farmer-Copilot",
    solutionTitle2: "Helps",
    solution1Title: "Live Crop Prices",
    solution1Desc: "View crop prices from multiple nearby mandis in one place.",
    solution2Title: "Best Market Comparison",
    solution2Desc: "Compare prices and find where you get the highest value.",
    solution3Title: "Smart Selling Insight",
    solution3Desc: "Get a simple suggestion on whether to sell now or wait.",
    solution4Title: "Farmer-Friendly Design",
    solution4Desc: "Clean, simple and mobile-first interface.",

    howItWorks: "How It Works",
    step1Title: "Select your crop",
    step1Desc: "Choose from a wide variety of crops available in your region.",
    step2Title: "Check prices",
    step2Desc: "See real-time prices across multiple nearby mandis.",
    step3Title: "Compare options",
    step3Desc: "Find the best selling price and calculate your profit.",
    step4Title: "Decide when to sell",
    step4Desc: "Get insights on whether to sell now or wait for better prices.",

    ctaTitle: "Farmers deserve transparent pricing.",
    ctaButton: "Try the Prototype",
    ctaSub: "NO LOGIN REQUIRED • FREE TO USE",

    footerCopyright: "Farmer-Copilot © 2025",
    footerBuilt: "Built to empower Indian farmers"
  },
  hi: {
    heroTitle: "फार्मर-कोपायलट",
    heroTagline: "सही दाम जानें। सही समय पर बेचें।",
    heroDesc: "एक सरल प्लेटफॉर्म जो भारतीय किसानों को मंडी के असली भाव देखने और बिचौलियों से बचने में मदद करता है।",
    checkPrices: "फसल के भाव देखें",
    builtFor: "भारतीय किसानों के लिए निर्मित 🇮🇳",

    problemTitle: "किसानों की आज की समस्याएं",
    problem1Title: "देरी से भुगतान",
    problem1Desc: "मंडियों में दिखाए जाने वाले फसल के भाव अक्सर पुराने होते हैं।",
    problem2Title: "बिचौलियों का मुनाफा",
    problem2Desc: "बिचौलिये अक्सर ३०-५०% मुनाफा ले लेते हैं।",
    problem3Title: "दबाव में बिक्री",
    problem3Desc: "किसान दबाव में २-३ दिनों के भीतर फसल बेच देते हैं।",
    problem4Title: "भाव की स्पष्टता नहीं",
    problem4Desc: "उचित मूल्य पर बातचीत करने के लिए स्पष्ट जानकारी नहीं होती।",

    solutionTitle1: "फार्मर-कोपायलट कैसे",
    solutionTitle2: "मदद करता है",
    solution1Title: "लाइव फसल भाव",
    solution1Desc: "आसपास की कई मंडियों के भाव एक ही जगह देखें।",
    solution2Title: "बाजार की तुलना",
    solution2Desc: "भाव की तुलना करें और जानें कि आपको सबसे ज्यादा फायदा कहां मिलेगा।",
    solution3Title: "बुद्धिमानी से बिक्री",
    solution3Desc: "जानें कि अभी फसल बेचनी चाहिए या अच्छे दाम का इंतजार करना चाहिए।",
    solution4Title: "किसान-हितैषी डिजाइन",
    solution4Desc: "साफ, सरल और मोबाइल-फर्स्ट इंटरफेस।",

    howItWorks: "यह कैसे काम करता है",
    step1Title: "अपनी फसल चुनें",
    step1Desc: "अपने क्षेत्र में उपलब्ध फसलों में से चुनें।",
    step2Title: "भाव जांचें",
    step2Desc: "आसपास की कई मंडियों के रियल-टाइम भाव देखें।",
    step3Title: "विकल्पों की तुलना करें",
    step3Desc: "सबसे अच्छी बिक्री कीमत खोजें और अपना मुनाफा कैलकुलेट करें।",
    step4Title: "बेचने का निर्णय लें",
    step4Desc: "जानें कि अभी बेचना सही है या बेहतर भाव का इंतजार करना।",

    ctaTitle: "किसानों को पारदर्शी मूल्य मिलना चाहिए।",
    ctaButton: "प्रोटोटाइप आज़माएं",
    ctaSub: "लॉगिन की जरूरत नहीं • मुफ्त उपयोग",

    footerCopyright: "फार्मर-कोपायलट © 2025",
    footerBuilt: "भारतीय किसानों को सशक्त बनाने के लिए निर्मित"
  }
};

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const t = translations[lang];

  return (
    <div className="flex flex-col min-h-screen relative">

      {/* LANGUAGE TOGGLE BUTTON */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setLang(lang === "en" ? "hi" : "en")}
          className="bg-white/90 backdrop-blur border border-gray-200 shadow-lg px-4 py-2 rounded-full font-bold text-green-700 hover:bg-green-50 transition-all flex items-center gap-2"
        >
          <span>{lang === "en" ? "🇮🇳 Hindi" : "🇬🇧 English"}</span>
        </button>
      </div>

      {/* 1️⃣ HERO SECTION */}
      <section className="flex flex-col items-center justify-center bg-gradient-to-b from-green-50 to-white p-6 text-center py-20 lg:py-32">
        <div className="max-w-4xl space-y-8">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900">
            {t.heroTitle}
          </h1>
          <p className="text-xl md:text-2xl font-bold text-green-700">
            {t.heroTagline}
          </p>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            {t.heroDesc}
          </p>
          <div className="pt-4">
            <Link href="/onboarding">
              <button className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white text-lg font-semibold rounded-full shadow-lg transition-all transform hover:scale-105">
                {t.checkPrices}
              </button>
            </Link>
          </div>
          <p className="pt-8 text-sm font-medium text-gray-500">
            {t.builtFor}
          </p>
        </div>
      </section>

      {/* 2️⃣ PROBLEM SECTION */}
      <section className="bg-gray-50 py-24 px-6 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-red-100 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-0 w-64 h-64 bg-green-50 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-16 tracking-tight">
            {t.problemTitle}
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="group relative bg-white p-6 rounded-2xl border border-red-100 shadow-sm transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(239,68,68,0.2)] hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <svg className="w-24 h-24 text-red-600 transform rotate-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" /></svg>
              </div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" /></svg>
                </div>
                <h3 className="text-gray-900 font-bold text-lg md:text-xl leading-snug">
                  {t.problem1Title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm md:text-base leading-relaxed">
                  {t.problem1Desc}
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative bg-white p-6 rounded-2xl border border-red-100 shadow-sm transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(239,68,68,0.2)] hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <svg className="w-24 h-24 text-red-600 transform rotate-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" /></svg>
              </div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" /></svg>
                </div>
                <h3 className="text-gray-900 font-bold text-lg md:text-xl leading-snug">
                  {t.problem2Title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm md:text-base leading-relaxed">
                  {t.problem2Desc}
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative bg-white p-6 rounded-2xl border border-red-100 shadow-sm transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(239,68,68,0.2)] hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <svg className="w-24 h-24 text-red-600 transform rotate-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" /></svg>
              </div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" /></svg>
                </div>
                <h3 className="text-gray-900 font-bold text-lg md:text-xl leading-snug">
                  {t.problem3Title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm md:text-base leading-relaxed">
                  {t.problem3Desc}
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="group relative bg-white p-6 rounded-2xl border border-red-100 shadow-sm transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(239,68,68,0.2)] hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <svg className="w-24 h-24 text-red-600 transform rotate-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" /></svg>
              </div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" /></svg>
                </div>
                <h3 className="text-gray-900 font-bold text-lg md:text-xl leading-snug">
                  {t.problem4Title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm md:text-base leading-relaxed">
                  {t.problem4Desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ SOLUTION SECTION */}
      <section className="bg-white py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-16 tracking-tight">
            {t.solutionTitle1} <span className="text-green-600">{t.solutionTitle2}</span>
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Live Crop Prices */}
            <div className="group relative bg-white p-6 rounded-2xl border border-green-100 shadow-sm transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(22,163,74,0.2)] hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <svg className="w-24 h-24 text-green-600 transform -rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
              </div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                </div>
                <h3 className="text-gray-900 font-bold text-lg md:text-xl leading-snug">
                  {t.solution1Title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm md:text-base leading-relaxed">
                  {t.solution1Desc}
                </p>
              </div>
            </div>

            {/* Card 2: Best Market Comparison */}
            <div className="group relative bg-white p-6 rounded-2xl border border-green-100 shadow-sm transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(22,163,74,0.2)] hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <svg className="w-24 h-24 text-green-600 transform -rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path></svg>
              </div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path></svg>
                </div>
                <h3 className="text-gray-900 font-bold text-lg md:text-xl leading-snug">
                  {t.solution2Title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm md:text-base leading-relaxed">
                  {t.solution2Desc}
                </p>
              </div>
            </div>

            {/* Card 3: Smart Selling Insight */}
            <div className="group relative bg-white p-6 rounded-2xl border border-green-100 shadow-sm transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(22,163,74,0.2)] hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <svg className="w-24 h-24 text-green-600 transform -rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
              </div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <h3 className="text-gray-900 font-bold text-lg md:text-xl leading-snug">
                  {t.solution3Title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm md:text-base leading-relaxed">
                  {t.solution3Desc}
                </p>
              </div>
            </div>

            {/* Card 4: Farmer-Friendly Design */}
            <div className="group relative bg-white p-6 rounded-2xl border border-green-100 shadow-sm transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(22,163,74,0.2)] hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <svg className="w-24 h-24 text-green-600 transform -rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
              </div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                </div>
                <h3 className="text-gray-900 font-bold text-lg md:text-xl leading-snug">
                  {t.solution4Title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm md:text-base leading-relaxed">
                  {t.solution4Desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4️⃣ HOW IT WORKS SECTION */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-16 tracking-tight">
            {t.howItWorks}
          </h2>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-green-200 -translate-y-1/2 z-0"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center text-4xl shadow-lg shadow-green-200 mb-6 border-4 border-white">
                  🌾
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t.step1Title}</h3>
                <p className="text-gray-600">{t.step1Desc}</p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center text-4xl shadow-lg shadow-green-200 mb-6 border-4 border-white">
                  📊
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t.step2Title}</h3>
                <p className="text-gray-600">{t.step2Desc}</p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center text-4xl shadow-lg shadow-green-200 mb-6 border-4 border-white">
                  💰
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t.step3Title}</h3>
                <p className="text-gray-600">{t.step3Desc}</p>
              </div>

              {/* Step 4 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center text-4xl shadow-lg shadow-green-200 mb-6 border-4 border-white">
                  ⏱️
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t.step4Title}</h3>
                <p className="text-gray-600">{t.step4Desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ CTA SECTION */}
      <section className="bg-green-900 py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {t.ctaTitle}
          </h2>

          <div className="pt-4">
            <Link href="/onboarding">
              <button className="px-10 py-5 bg-white text-green-900 text-xl font-bold rounded-full shadow-2xl hover:bg-green-50 transition-all transform hover:scale-105 hover:shadow-white/20">
                {t.ctaButton}
              </button>
            </Link>
          </div>

          <p className="text-green-200 text-sm font-medium tracking-wide">
            {t.ctaSub}
          </p>
        </div>
      </section>

      {/* 6️⃣ FOOTER */}
      <footer className="bg-gray-900 py-8 text-center border-t border-gray-800">
        <p className="text-gray-400 font-medium">
          {t.footerCopyright}
        </p>
        <p className="text-gray-600 text-sm mt-1">
          {t.footerBuilt}
        </p>
      </footer>

    </div>
  );
}
