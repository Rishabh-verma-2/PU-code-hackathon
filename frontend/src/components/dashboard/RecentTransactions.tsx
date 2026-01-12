"use client";

import { useState } from "react";
import Link from "next/link";
import TransactionDetailsModal, { Transaction } from "./TransactionDetailsModal";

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

interface RecentTransactionsProps {
    limit?: number;
    filter?: 'Today' | 'Week' | 'Month';
    showTitle?: boolean;
}

export default function RecentTransactions({ limit, filter, showTitle = true }: RecentTransactionsProps) {
    const [selectedTxn, setSelectedTxn] = useState<Transaction | null>(null);

    let displayedTransactions = MOCK_TRANSACTIONS;

    if (filter === 'Today') {
        displayedTransactions = MOCK_TRANSACTIONS.slice(0, 2);
    } else if (filter === 'Week') {
        displayedTransactions = MOCK_TRANSACTIONS.slice(0, 4);
    }

    if (limit) {
        displayedTransactions = displayedTransactions.slice(0, limit);
    }

    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {showTitle && (
                <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                    <h2 className="font-bold text-lg text-gray-900">Transaction History</h2>
                    <Link href="/dashboard/payments" className="text-sm font-bold text-blue-600 hover:text-blue-700">View All →</Link>
                </div>
            )}

            <div className="divide-y divide-gray-100">
                {displayedTransactions.map((txn) => (
                    <div
                        key={txn.id}
                        onClick={() => setSelectedTxn(txn)}
                        className="p-4 hover:bg-gray-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer group"
                    >
                        <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 ${txn.type === 'credit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                                }`}>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    {txn.type === 'credit'
                                        ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                                        : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                                    }
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">{txn.description}</h4>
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

            {selectedTxn && (
                <TransactionDetailsModal
                    transaction={selectedTxn}
                    onClose={() => setSelectedTxn(null)}
                />
            )}
        </div>
    );
}
