"use client";

import { useEffect } from "react";

interface Order {
    id: string;
    buyerName: string;
    cropName: string;
    variety: string;
    quantity: string;
    price: string;
    totalAmount: string;
    status: string;
    date: string;
    deliveryType: string;
    location: string;
}

interface OrderDetailsModalProps {
    order: Order;
    onClose: () => void;
}

export default function OrderDetailsModal({ order, onClose }: OrderDetailsModalProps) {
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    return (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative animate-in fade-in zoom-in duration-200">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-100 sticky top-0 bg-white z-10">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Order Details</h2>
                        <p className="text-sm text-gray-500 mt-1">ID: #{order.id}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <div className="p-6 md:p-8 space-y-8">
                    {/* Status Badge */}
                    <div className="flex justify-end">
                        <span className={`px-3 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide border ${order.status === 'New' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                order.status === 'Accepted' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' :
                                    order.status === 'In Transit' ? 'bg-purple-50 text-purple-600 border-purple-100' :
                                        order.status === 'Completed' ? 'bg-green-50 text-green-600 border-green-100' :
                                            'bg-red-50 text-red-600 border-red-100'
                            }`}>
                            {order.status}
                        </span>
                    </div>

                    {/* Main Grid */}
                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Buyer Info */}
                        <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">Buyer Information</h3>
                            <div className="space-y-3">
                                <div>
                                    <p className="text-xs text-gray-400 mb-1">Name</p>
                                    <p className="font-bold text-gray-900 leading-tight">{order.buyerName}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 mb-1">Location</p>
                                    <p className="font-medium text-gray-700 leading-tight">{order.location}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 mb-1">Contact</p>
                                    <p className="font-medium text-gray-700">+91 98765 43210</p>
                                    <p className="text-xs text-gray-500">buyer@example.com</p>
                                </div>
                            </div>
                        </div>

                        {/* Order Info */}
                        <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">Order Specifics</h3>
                            <div className="space-y-3">
                                <div>
                                    <p className="text-xs text-gray-400 mb-1">Crop Details</p>
                                    <p className="font-bold text-gray-900 leading-tight">{order.cropName}</p>
                                    <p className="text-sm text-gray-600">{order.variety}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-xs text-gray-400 mb-1">Quantity</p>
                                        <p className="font-medium text-gray-700">{order.quantity}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 mb-1">Price</p>
                                        <p className="font-medium text-gray-700">{order.price}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Financials & Delivery */}
                    <div className="border-t border-gray-100 pt-6">
                        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                            <div className="w-full md:w-auto">
                                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Delivery Method</p>
                                <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-3">
                                    <span className="text-2xl">{order.deliveryType === 'Platform Transport' ? '🚚' : '🏪'}</span>
                                    <div>
                                        <p className="font-bold text-gray-800 text-sm">{order.deliveryType}</p>
                                        <p className="text-xs text-gray-500">Standard Delivery</p>
                                    </div>
                                </div>
                            </div>

                            <div className="text-right w-full md:w-auto">
                                <p className="text-sm text-gray-500 mb-1">Total Order Amount</p>
                                <p className="text-3xl font-bold text-gray-900">{order.totalAmount}</p>
                                <p className="text-xs text-green-600 font-medium mt-1">Payment Pending</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-bold hover:bg-gray-50 transition-colors shadow-sm"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
