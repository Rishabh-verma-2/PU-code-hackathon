"use client";

import { useState, useEffect } from "react";
import { X, Upload } from "lucide-react";

interface AddListingModalProps {
    onClose: () => void;
}

export default function AddListingModal({ onClose }: AddListingModalProps) {
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Mock API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setLoading(false);
        onClose();
        // Here you would typically show a success toast
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-end md:items-center justify-center p-0 md:p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full md:max-w-lg md:rounded-2xl rounded-t-2xl shadow-2xl flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-2xl">
                    <h2 className="text-lg font-bold text-gray-900">Add New Listing</h2>
                    <button
                        onClick={onClose}
                        className="p-2 bg-white rounded-full text-gray-500 hover:text-gray-900 shadow-sm border border-gray-100"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Image Upload Mock */}
                        <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                                <Upload className="w-6 h-6 text-green-600" />
                            </div>
                            <p className="text-sm font-bold text-gray-600">Upload Crop Photos</p>
                            <p className="text-xs text-gray-400">Tap to select or take photo</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Crop Name</label>
                                <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 font-medium focus:ring-2 focus:ring-green-500 outline-none">
                                    <option>Wheat</option>
                                    <option>Rice</option>
                                    <option>Potato</option>
                                    <option>Tomato</option>
                                    <option>Onion</option>
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Variety</label>
                                <input type="text" placeholder="e.g. Sharbati" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 font-medium outline-none focus:border-green-500" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Quantity (Quintal)</label>
                                <input type="number" placeholder="0" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 font-medium outline-none focus:border-green-500" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Expected Price (₹)</label>
                                <input type="number" placeholder="0" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 font-medium outline-none focus:border-green-500" />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Description (Optional)</label>
                            <textarea rows={3} placeholder="Add any details about quality, harvest date etc." className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 font-medium outline-none focus:border-green-500 resize-none"></textarea>
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-green-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-green-500/30 hover:bg-green-700 active:scale-[0.98] transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Posting...
                                    </>
                                ) : (
                                    'Post Listing'
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
