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

interface OrderBillModalProps {
    order: Order;
    onClose: () => void;
}

export default function OrderBillModal({ order, onClose }: OrderBillModalProps) {
    useEffect(() => {
        // Disable scrolling when modal is open
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 print:p-0 print:bg-white print:static">
            <style type="text/css" media="print">
                {`
                @page { size: auto; margin: 0; }
                body * {
                    visibility: hidden;
                }
                #invoice-modal-wrapper, #invoice-modal-wrapper * {
                    visibility: visible;
                }
                #invoice-modal-wrapper {
                    position: fixed;
                    left: 0;
                    top: 0;
                    width: 100%;
                    height: 100%;
                    margin: 0;
                    padding: 0;
                    background: white;
                    z-index: 9999;
                }
                #invoice-content {
                    width: 100%;
                    max-width: none;
                    margin: 0;
                    padding: 20mm; 
                }
                `}
            </style>
            {/* Modal Content */}
            <div id="invoice-modal-wrapper" className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto print:shadow-none print:w-full print:max-w-none print:h-auto print:overflow-visible relative">

                <div className="sticky top-0 bg-white z-10 px-6 py-4 border-b border-gray-100 flex justify-between items-center print:hidden shadow-sm">
                    <h2 className="text-lg font-bold text-gray-800">Bill Details</h2>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors shadow-lg shadow-green-500/20 text-sm"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
                            Download / Print
                        </button>
                        <button
                            onClick={onClose}
                            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                </div>

                {/* Invoice Content */}
                <div className="p-6 md:p-12 print:p-8" id="invoice-content">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-12">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-3xl">🌱</span>
                                <span className="text-2xl font-bold text-green-700">SmartFasal</span>
                            </div>
                            <p className="text-gray-500 text-sm">Empowering Farmers, Connecting Markets</p>
                        </div>
                        <div className="text-right">
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">INVOICE</h1>
                            <p className="text-gray-500 font-medium">#{order.id}</p>
                            <p className="text-sm text-gray-400 mt-1">Date: {order.date}</p>
                        </div>
                    </div>

                    {/* Parties Details */}
                    <div className="grid grid-cols-2 gap-12 mb-12">
                        <div>
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Bill To (Buyer)</h3>
                            <p className="font-bold text-gray-900 text-lg">{order.buyerName}</p>
                            <p className="text-gray-600">{order.location}</p>
                            <p className="text-gray-600">buyer@example.com</p>
                            <p className="text-gray-600">+91 98765 43210</p>
                        </div>
                        <div className="text-right">
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Bill From (Seller)</h3>
                            <p className="font-bold text-gray-900 text-lg">Ramesh Kumar</p>
                            <p className="text-gray-600">Honeypur Mandi</p>
                            <p className="text-gray-600">ramesh.k@example.com</p>
                            <p className="text-gray-600">+91 12345 67890</p>
                        </div>
                    </div>

                    <div className="mb-10 overflow-x-auto">
                        <table className="w-full border-collapse border border-gray-200 min-w-[600px]">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="text-left py-3 px-4 text-sm font-bold text-gray-700 uppercase tracking-wide border border-gray-200 w-1/2">Item Description</th>
                                    <th className="text-center py-3 px-4 text-sm font-bold text-gray-700 uppercase tracking-wide border border-gray-200 w-[16%]">Quantity</th>
                                    <th className="text-right py-3 px-4 text-sm font-bold text-gray-700 uppercase tracking-wide border border-gray-200 w-[17%]">Price</th>
                                    <th className="text-right py-3 px-4 text-sm font-bold text-gray-700 uppercase tracking-wide border border-gray-200 w-[17%]">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                <tr>
                                    <td className="py-4 px-4 border border-gray-200 align-top">
                                        <p className="font-bold text-gray-900">{order.cropName}</p>
                                        <p className="text-sm text-gray-500 mt-1">Variety: {order.variety}</p>
                                        <div className="inline-block mt-2 px-2 py-1 rounded-md bg-gray-50 text-xs text-gray-600 font-medium border border-gray-100">
                                            {order.deliveryType}
                                        </div>
                                    </td>
                                    <td className="text-center py-4 px-4 font-medium text-gray-700 border border-gray-200 align-top">{order.quantity}</td>
                                    <td className="text-right py-4 px-4 font-medium text-gray-700 border border-gray-200 align-top">{order.price}</td>
                                    <td className="text-right py-4 px-4 font-bold text-gray-900 border border-gray-200 align-top">{order.totalAmount}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Total */}
                    <div className="flex justify-end mb-16">
                        <div className="w-64 bg-gray-50 rounded-lg p-6">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-gray-600 font-medium">Subtotal</span>
                                <span className="font-bold text-gray-900">{order.totalAmount}</span>
                            </div>
                            <div className="flex justify-between items-center mb-4 text-sm text-gray-500">
                                <span>Platform Fee (0%)</span>
                                <span>₹ 0</span>
                            </div>
                            <div className="border-t border-gray-200 my-4"></div>
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-bold text-gray-900">Total</span>
                                <span className="text-2xl font-bold text-green-700">{order.totalAmount}</span>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="text-center border-t border-gray-100 pt-8">
                        <p className="text-gray-500 font-medium mb-2">Thank you for your business!</p>
                        <p className="text-xs text-gray-400">If you have any questions about this invoice, please contact support@smartfasal.com</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
