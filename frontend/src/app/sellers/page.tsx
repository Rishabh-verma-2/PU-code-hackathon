"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";

const SELLERS_LIST = [
    { id: 1, name: "Rajesh Kumar", location: "Bhopal, MP", crop: "Premium Wheat", price: "₹2,450/q", quantity: "50 Tons", rating: 4.8 },
    { id: 2, name: "Suresh Patil", location: "Nashik, MH", crop: "Organic Onions", price: "₹1,980/q", quantity: "20 Tons", rating: 4.9 },
    { id: 3, name: "Amit Singh", location: "Ludhiana, PB", crop: "Basmati Rice", price: "₹3,200/q", quantity: "100 Tons", rating: 4.7 },
    { id: 4, name: "Vijay Sharma", location: "Indore, MP", crop: "Soybean", price: "₹5,200/q", quantity: "30 Tons", rating: 4.6 },
];

export default function SellersPage() {
    return (
        <div className="min-h-screen bg-gray-50 pt-44 lg:pt-52 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-extrabold text-green-950 mb-4">Crop Sellers</h1>
                        <p className="text-lg text-gray-600">Connect directly with verified farmers across the country.</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="px-6 py-3 bg-white border border-gray-200 rounded-xl font-bold text-gray-700 hover:border-green-600 transition-all shadow-sm">
                            Filter by Crop
                        </button>
                        <button className="px-6 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg hover:shadow-green-200">
                            Post a Requirement
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SELLERS_LIST.map((seller) => (
                        <div key={seller.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-700 font-bold text-xl">
                                    {seller.name[0]}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-700 transition-colors">{seller.name}</h3>
                                    <p className="text-gray-500 flex items-center gap-1 text-sm">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                        {seller.location}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between p-3 bg-gray-50 rounded-xl">
                                    <span className="text-gray-600 font-medium">Crop</span>
                                    <span className="text-gray-900 font-bold">{seller.crop}</span>
                                </div>
                                <div className="flex justify-between p-3 bg-gray-50 rounded-xl">
                                    <span className="text-gray-600 font-medium">Price</span>
                                    <span className="text-green-700 font-bold">{seller.price}</span>
                                </div>
                                <div className="flex justify-between p-3 bg-gray-50 rounded-xl">
                                    <span className="text-gray-600 font-medium">Available</span>
                                    <span className="text-gray-900 font-bold">{seller.quantity}</span>
                                </div>
                            </div>

                            <button className="w-full py-4 bg-green-50 text-green-700 font-bold rounded-2xl group-hover:bg-green-600 group-hover:text-white transition-all border border-green-100 group-hover:border-transparent">
                                Contact Seller
                            </button>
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
