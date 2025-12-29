"use client";

import RevealOnScroll from "@/components/RevealOnScroll";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";

export default function HowItWorksPage() {
    return (
        <div className="min-h-screen bg-white overflow-x-hidden">

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-green-50 to-white">
                <div className="max-w-7xl mx-auto text-center">
                    <RevealOnScroll>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-green-950 mb-6 leading-tight">
                            Simple, Transparent, <br /> and Profitable.
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                            SmartFasal connects farmers directly with buyers, eliminating middlemen and ensuring fair prices for everyone.
                        </p>
                    </RevealOnScroll>
                </div>
            </section>

            {/* For Farmers Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <RevealOnScroll>
                        <div className="text-center mb-16">
                            <span className="bg-green-100 text-green-800 text-sm font-bold px-4 py-2 rounded-full uppercase tracking-wider">For Farmers</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-6">How to Sell Your Crops</h2>
                        </div>

                        <div className="grid md:grid-cols-4 gap-8 relative">
                            {/* Connector Line (Desktop) */}
                            <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-0.5 border-t-2 border-dashed border-green-200 -z-10"></div>

                            {[
                                {
                                    step: 1,
                                    title: "Register",
                                    desc: "Sign up as a farmer using your mobile number.",
                                    icon: "📱"
                                },
                                {
                                    step: 2,
                                    title: "List Crop",
                                    desc: "Add crop details, quantity, and expected price.",
                                    icon: "🌾"
                                },
                                {
                                    step: 3,
                                    title: "Get Offers",
                                    desc: "Receive direct bids from verified buyers nearby.",
                                    icon: "💬"
                                },
                                {
                                    step: 4,
                                    title: "Sell & Earn",
                                    desc: "Accept the best offer and get paid securely.",
                                    icon: "💰"
                                }
                            ].map((item, index) => (
                                <div key={index} className="flex flex-row md:flex-col items-start md:items-center text-left md:text-center bg-white p-6 rounded-2xl shadow-sm border border-green-50 relative">
                                    <div className="w-16 h-16 rounded-full bg-green-600 text-white text-2xl font-bold flex flex-shrink-0 items-center justify-center mr-4 md:mr-0 md:mb-6 shadow-lg shadow-green-200 z-10">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-1 md:mb-2">{item.title}</h3>
                                        <p className="text-gray-600 leading-relaxed text-sm md:text-base">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </RevealOnScroll>
                </div>
            </section>

            {/* For Buyers Section */}
            <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <RevealOnScroll>
                        <div className="text-center mb-16">
                            <span className="bg-blue-100 text-blue-800 text-sm font-bold px-4 py-2 rounded-full uppercase tracking-wider">For Buyers</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-6">How to Buy Fresh Crops</h2>
                        </div>

                        <div className="grid md:grid-cols-4 gap-8 relative">
                            {/* Connector Line (Desktop) */}
                            <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-0.5 border-t-2 border-dashed border-blue-200 -z-10"></div>

                            {[
                                {
                                    step: 1,
                                    title: "Sign Up",
                                    desc: "Register as a buyer to access fresh produce.",
                                    icon: "📝"
                                },
                                {
                                    step: 2,
                                    title: "Browse",
                                    desc: "Search for crops by location, quality, and price.",
                                    icon: "🔍"
                                },
                                {
                                    step: 3,
                                    title: "Connect",
                                    desc: "Chat or call farmers directly to negotiate.",
                                    icon: "📞"
                                },
                                {
                                    step: 4,
                                    title: "Purchase",
                                    desc: "Pay and arrange pickup directly from the farm.",
                                    icon: "🚛"
                                }
                            ].map((item, index) => (
                                <div key={index} className="flex flex-row md:flex-col items-start md:items-center text-left md:text-center bg-white p-6 rounded-2xl shadow-sm border border-blue-50 relative">
                                    <div className="w-16 h-16 rounded-full bg-blue-600 text-white text-2xl font-bold flex flex-shrink-0 items-center justify-center mr-4 md:mr-0 md:mb-6 shadow-lg shadow-blue-200 z-10">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-1 md:mb-2">{item.title}</h3>
                                        <p className="text-gray-600 leading-relaxed text-sm md:text-base">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </RevealOnScroll>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-gradient-to-r from-green-900 to-green-800 text-white">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-8 leading-tight">
                        Start Your Journey with SmartFasal
                    </h2>
                    <p className="text-lg text-green-100 mb-10 max-w-2xl mx-auto">
                        Join thousands of farmers and buyers who are already trading smarter, faster, and fairer.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link href="/signup?role=farmer" className="w-full sm:w-auto">
                            <button className="w-full px-8 py-4 bg-white text-green-900 text-lg font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                                Join as Farmer
                            </button>
                        </Link>

                        <Link href="/signup?role=buyer" className="w-full sm:w-auto">
                            <button className="w-full px-8 py-4 bg-green-700 text-white text-lg font-bold rounded-full shadow-lg hover:bg-green-600 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 border border-green-600">
                                Join as Buyer
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />

        </div>
    );
}
