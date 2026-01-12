"use client";

import { useEffect } from "react";

export interface Transaction {
    id: string;
    description: string;
    amount: string;
    type: 'credit' | 'debit';
    status: 'Completed' | 'Pending' | 'Failed';
    date: string;
    partyName: string;
}

interface TransactionDetailsModalProps {
    transaction: Transaction;
    onClose: () => void;
}

export default function TransactionDetailsModal({ transaction, onClose }: TransactionDetailsModalProps) {
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    return (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-y-auto relative animate-in fade-in zoom-in duration-200">
                {/* Header */}
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-gray-900">Transaction Details</h2>
                    <button
                        onClick={onClose}
                        className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-full transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {/* Amount & Status */}
                    <div className="text-center">
                        <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                        <h1 className={`text-4xl font-bold mb-2 ${transaction.type === 'credit' ? 'text-green-600' : 'text-gray-900'}`}>
                            {transaction.type === 'credit' ? '+' : '-'} {transaction.amount}
                        </h1>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${transaction.status === 'Completed' ? 'bg-green-50 text-green-600' :
                                transaction.status === 'Pending' ? 'bg-yellow-50 text-yellow-600' : 'bg-red-50 text-red-600'
                            }`}>
                            {transaction.status}
                        </span>
                    </div>

                    {/* Details Grid */}
                    <div className="border border-gray-100 rounded-lg divide-y divide-gray-100">
                        <div className="grid grid-cols-2 p-3">
                            <span className="text-sm text-gray-500">Transaction ID</span>
                            <span className="text-sm font-bold text-gray-900 text-right">{transaction.id}</span>
                        </div>
                        <div className="grid grid-cols-2 p-3">
                            <span className="text-sm text-gray-500">Date & Time</span>
                            <span className="text-sm font-bold text-gray-900 text-right">{transaction.date}</span>
                        </div>
                        <div className="grid grid-cols-2 p-3">
                            <span className="text-sm text-gray-500">Party / Entity</span>
                            <span className="text-sm font-bold text-gray-900 text-right">{transaction.partyName}</span>
                        </div>
                        <div className="grid grid-cols-2 p-3">
                            <span className="text-sm text-gray-500">Payment Type</span>
                            <span className="text-sm font-bold text-gray-900 text-right capitalize">{transaction.type}</span>
                        </div>
                    </div>

                    <div className="bg-blue-50 p-3 rounded-lg flex gap-3 items-start">
                        <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <p className="text-sm text-blue-800 leading-relaxed">
                            <span className="font-bold">Note:</span> {transaction.description}
                        </p>
                    </div>

                    <button className="w-full py-3 rounded-lg border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                        Download Receipt
                    </button>
                </div>
            </div>
        </div>
    );
}
