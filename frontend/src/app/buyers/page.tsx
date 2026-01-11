"use client";

import Footer from "@/components/Footer";

const BUYERS_LIST = [
    { id: 1, company: "FreshMart Retail", location: "Bangalore, KA", requirements: ["Wheat", "Tomato"], volume: "10 Tons/month", type: "Retail Chain" },
    { id: 2, company: "AgriExport Global", location: "Mumbai, MH", requirements: ["Basmati Rice", "Soybean"], volume: "500 Tons/year", type: "Exporter" },
    { id: 3, company: "Pioneer Food Labs", location: "Hyderabad, TS", requirements: ["Organice Maize"], volume: "5 Tons/batch", type: "Food Processor" },
    { id: 4, company: "Nature's Basket", location: "Delhi, DL", requirements: ["Exotic Fruits", "Vegetables"], volume: "Weekly Supply", type: "Gourmet Store" },
];

export default function BuyersPage() {
    return (
        <div className="min-h-screen bg-gray-50 pt-44 lg:pt-52 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-extrabold text-green-950 mb-4">Bulk Buyers</h1>
                        <p className="text-lg text-gray-600">Find large-scale buyers and processing industries.</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="px-6 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg hover:shadow-green-200">
                            List Your Stock
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {BUYERS_LIST.map((buyer) => (
                        <div key={buyer.id} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-green-200 transition-all group overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" /></svg>
                            </div>

                            <div className="flex flex-col h-full">
                                <div className="mb-6">
                                    <span className="inline-block px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-black uppercase tracking-widest mb-3 border border-green-100">
                                        {buyer.type}
                                    </span>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{buyer.company}</h3>
                                    <p className="text-gray-500 font-medium">{buyer.location}</p>
                                </div>

                                <div className="flex-1 space-y-4 mb-8">
                                    <div>
                                        <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Buying Requirements</p>
                                        <div className="flex flex-wrap gap-2">
                                            {buyer.requirements.map((req, i) => (
                                                <span key={i} className="px-3 py-1 bg-gray-50 text-gray-700 rounded-lg text-sm font-semibold border border-gray-100 italic">
                                                    #{req}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Estimated Volume</p>
                                        <p className="text-lg font-bold text-green-800">{buyer.volume}</p>
                                    </div>
                                </div>

                                <button className="w-full py-4 bg-gray-900 text-white font-bold rounded-2xl hover:bg-green-600 transition-all">
                                    Send Quotation
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="mt-20">
                <Footer />
            </div>
        </div>
    );
}
