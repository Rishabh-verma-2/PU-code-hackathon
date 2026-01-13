"use client";

import { useState } from "react";
import Link from "next/link";
import TransactionDetailsModal from "./TransactionDetailsModal";
import { ArrowUpRight, ArrowDownLeft, ChevronRight } from "lucide-react";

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
                                {txn.type === 'credit'
                                    ? <ArrowDownLeft className="w-5 h-5" />
                                    : <ArrowUpRight className="w-5 h-5" />
                                }
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">{txn.description}</h4>
                                <p className="text-xs text-gray-500">{txn.date} • {txn.partyName}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                            <div className="flex items-center gap-3 text-right">
                                <p className={`font-black whitespace-nowrap ${txn.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                                    {txn.type === 'credit' ? '+' : '-'} {txn.amount}
                                </p>
                                <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${txn.status === 'Completed' ? 'bg-green-50 text-green-600 border border-green-100' :
                                    txn.status === 'Pending' ? 'bg-yellow-50 text-yellow-600 border border-yellow-100' : 'bg-red-50 text-red-600 border border-red-100'
                                    }`}>
                                    {txn.status}
                                </span>
                            </div>
                            <button className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-blue-600 transition-colors shrink-0">
                                <ChevronRight className="w-5 h-5" />
                            </button>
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
