"use client";


import { MapPin, Calendar, Tag, Info } from "lucide-react";
import PriceTrendCard from "@/components/PriceTrendCard";

interface PriceTrendModalProps {
    isOpen: boolean;
    onClose: () => void;
    crop: {
        name: string;
        price: string;
        unit?: string;
        trend: 'up' | 'down' | 'stable';
        updatedAt: string;
        location: string; // "Mandi, District"
        state: string;
        category: string; // Variety
    } | null;
}

export default function PriceTrendModal({ isOpen, onClose, crop }: PriceTrendModalProps) {
    if (!isOpen || !crop) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl z-10 overflow-hidden animate-fade-in-up flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="p-6 pb-2 border-b border-gray-100 flex justify-between items-start bg-gray-50/50">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">{crop.name}</h2>
                        <p className="text-sm text-gray-500 font-medium">{crop.state}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 bg-white border border-gray-100 rounded-full hover:bg-gray-100 transition-colors shadow-sm"
                    >
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <div className="p-6 pt-4 overflow-y-auto custom-scrollbar">
                    {/* Current Price */}
                    <div className="flex items-end gap-2 mb-6">
                        <h3 className="text-4xl font-extrabold text-gray-900 tracking-tight">₹ {crop.price}</h3>
                        <span className="text-sm text-gray-400 font-bold mb-1.5 uppercase">/{crop.unit || 'quintal'}</span>
                        <div className="ml-auto text-right">
                            <span className={`block w-fit ml-auto px-2.5 py-1 rounded-full text-xs font-bold ${crop.trend === 'up' ? 'bg-green-100 text-green-700' : crop.trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                                {crop.trend === 'up' ? '▲ Rising' : crop.trend === 'down' ? '▼ Falling' : '● Stable'}
                            </span>
                        </div>
                    </div>

                    {/* Detailed Info Grid */}
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Market Details</h4>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg text-blue-500 shadow-sm">
                                    <MapPin className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-bold">Mandi & District</p>
                                    <p className="text-sm font-bold text-gray-900">{crop.location}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg text-orange-500 shadow-sm">
                                    <Tag className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-bold">Variety / Grade</p>
                                    <p className="text-sm font-bold text-gray-900">{crop.category}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg text-purple-500 shadow-sm">
                                    <Calendar className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-bold">Last Updated</p>
                                    <p className="text-sm font-bold text-gray-900">{crop.updatedAt}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* AI Prediction Section */}
                    <div className="mt-6">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">AI Forecast</h4>
                        <PriceTrendCard commodity={crop.name} />
                    </div>

                    {/* Footer / Disclaimer */}
                    <div className="mt-6 flex gap-2 items-start p-3 bg-blue-50 rounded-xl">
                        <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                        <p className="text-xs text-blue-700 leading-relaxed font-medium">
                            Prices are updated daily from government mandis. Actual rates may vary based on quality and negotiation.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
