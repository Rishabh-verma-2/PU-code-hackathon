"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import TransactionDetailsModal from "./TransactionDetailsModal";
import { ArrowUpRight, ArrowDownLeft, ChevronRight, Loader2 } from "lucide-react";
import { farmerOrderService } from "@/services/farmerOrderService";

interface Transaction {
    id: string;
    description: string;
    amount: string;
    type: 'credit' | 'debit';
    status: 'Completed' | 'Pending' | 'Failed';
    date: string;
    partyName: string;
    rawDate?: Date; // For sorting
}

interface RecentTransactionsProps {
    limit?: number;
    filter?: 'Today' | 'Week' | 'Month';
    showTitle?: boolean;
}

export default function RecentTransactions({ limit, filter, showTitle = true }: RecentTransactionsProps) {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedTxn, setSelectedTxn] = useState<Transaction | null>(null);

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const response = await farmerOrderService.getIncomingOrders();
                if (response.success && Array.isArray(response.data)) {
                    const mappedTxns = response.data.map((order: any) => ({
                        id: order._id,
                        description: `Payment for Order #${order._id.slice(-6).toUpperCase()}`,
                        amount: `₹ ${new Intl.NumberFormat('en-IN').format(order.payableAmount)}`,
                        type: 'credit',
                        status: order.paymentStatus === 'Paid' ? 'Completed' : order.paymentStatus,
                        date: new Date(order.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric', month: 'short', year: 'numeric',
                            hour: '2-digit', minute: '2-digit'
                        }),
                        partyName: order.buyer?.name || "Unknown Buyer",
                        rawDate: new Date(order.createdAt)
                    }));

                    // Sort by newest first
                    mappedTxns.sort((a: any, b: any) => b.rawDate.getTime() - a.rawDate.getTime());
                    setTransactions(mappedTxns);
                }
            } catch (error) {
                console.error("Failed to fetch transactions", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchTransactions();
    }, []);

    let displayedTransactions = transactions;

    if (filter === 'Today') {
        const today = new Date().toDateString();
        displayedTransactions = transactions.filter(t => t.rawDate?.toDateString() === today);
    }
    // Simplified filter logic for brevity, can expand later

    if (limit) {
        displayedTransactions = displayedTransactions.slice(0, limit);
    }

    if (isLoading) {
        return (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex justify-center">
                <Loader2 className="w-8 h-8 text-green-600 animate-spin" />
            </div>
        );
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
                {displayedTransactions.length > 0 ? (
                    displayedTransactions.map((txn) => (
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
                    ))
                ) : (
                    <div className="p-8 text-center text-gray-500 text-sm">
                        No transactions found.
                    </div>
                )}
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
