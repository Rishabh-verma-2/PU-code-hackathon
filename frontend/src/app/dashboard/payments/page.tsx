"use client";

import { useState } from "react";
import Link from "next/link";

interface Transaction {
    id: string;
    description: string;
    amount: string;
    type: 'credit' | 'debit';
    status: 'Completed' | 'Pending' | 'Failed';
    date: string;
    partyName: string;
}

const MOCK_TRANSACTIONS: Transaction[] = [
    {
        id: "TXN-1001",
        description: "Payment for Order #ORD-1002",
        amount: "₹ 45,600",
        type: "credit",
        status: "Completed",
        date: "Today, 10:30 AM",
        partyName: "Ramesh Gupta"
    },
    {
        id: "TXN-1002",
        description: "Platform Fee Deduction",
        amount: "₹ 450",
        type: "debit",
        status: "Completed",
        date: "Today, 10:30 AM",
        partyName: "SmartFasal Platform"
    },
    {
        id: "TXN-1003",
        description: "Payment for Order #ORD-1004",
        amount: "₹ 1,80,000",
        type: "credit",
        status: "Pending",
        date: "Yesterday",
        partyName: "Organo Foods"
    },
    {
        id: "TXN-1004",
        description: "Transport Advance Payment",
        amount: "₹ 2,000",
        type: "debit",
        status: "Completed",
        date: "10 Jan 2025",
        partyName: "Logistics Partner"
    },
    {
        id: "TXN-1005",
        description: "Withdrawal to Bank Account",
        amount: "₹ 50,000",
        type: "debit",
        status: "Completed",
        date: "05 Jan 2025",
        partyName: "HDFC Bank ****1234"
    }
];

export default function PaymentsPage() {
    const [filter, setFilter] = useState<'Today' | 'Week' | 'Month'>('Month');

    // Mock filtering logic
    const displayedTransactions = filter === 'Today'
        ? MOCK_TRANSACTIONS.slice(0, 2)
        : filter === 'Week'
            ? MOCK_TRANSACTIONS.slice(0, 4)
            : MOCK_TRANSACTIONS;

    return (
        <div className="p-4 md:p-6 pb-24 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Link href="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Payments & Earnings</h1>
                        <p className="text-sm text-gray-500">Track your wallet balance and transaction history</p>
                    </div>
                </div>
                <div className="flex gap-2 bg-gray-100 p-1 rounded-lg self-start">
                    {(['Today', 'Week', 'Month'] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${filter === f ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            This {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Wallet & Stats */}
            <div className="grid md:grid-cols-3 gap-6">
                {/* Main Wallet Card */}
                <div className="md:col-span-1 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-gray-400 text-sm font-medium mb-1">Total Wallet Balance</p>
                        <h2 className="text-4xl font-bold mb-6">₹ 45,150</h2>

                        <div className="flex gap-3">
                            <button className="flex-1 bg-green-500 text-white py-2 rounded-lg font-bold text-sm hover:bg-green-600 transition-colors">
                                Withdraw
                            </button>
                            <button className="flex-1 bg-white/10 text-white py-2 rounded-lg font-bold text-sm hover:bg-white/20 transition-colors">
                                Add Money
                            </button>
                        </div>
                    </div>
                    {/* Decorative Circle */}
                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
                </div>

                {/* Stats */}
                <div className="md:col-span-2 grid grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 mb-3">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Completed Payments</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">₹ 2,15,400</h3>
                        <p className="text-xs text-green-600 mt-1 font-medium">+12% vs last month</p>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="w-10 h-10 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-600 mb-3">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Pending Payments</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">₹ 1,80,000</h3>
                        <p className="text-xs text-yellow-600 mt-1 font-medium">From 1 active order</p>
                    </div>
                </div>
            </div>

            {/* Transaction History */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                    <h2 className="font-bold text-lg text-gray-900">Transaction History</h2>
                    <button className="text-sm font-bold text-blue-600 hover:text-blue-700">Download Statement</button>
                </div>
                <div className="divide-y divide-gray-100">
                    {displayedTransactions.map((txn) => (
                        <div key={txn.id} className="p-4 hover:bg-gray-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${txn.type === 'credit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                                    }`}>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        {txn.type === 'credit'
                                            ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                                            : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                                        }
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm">{txn.description}</h4>
                                    <p className="text-xs text-gray-500">{txn.date} • {txn.partyName}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={`font-bold ${txn.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                                    {txn.type === 'credit' ? '+' : '-'} {txn.amount}
                                </p>
                                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide mt-1 ${txn.status === 'Completed' ? 'bg-green-50 text-green-600' :
                                        txn.status === 'Pending' ? 'bg-yellow-50 text-yellow-600' : 'bg-red-50 text-red-600'
                                    }`}>
                                    {txn.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
