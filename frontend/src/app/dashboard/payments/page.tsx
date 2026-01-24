"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
    Wallet, CreditCard, ArrowUpRight, ArrowDownLeft,
    Download, Search, Filter, Sparkles, X, ArrowLeft,
    TrendingUp, History, CheckCircle, ChevronRight, Loader2
} from "lucide-react";
import TransactionDetailsModal from "@/components/dashboard/farmer/TransactionDetailsModal";
import { useLanguage } from "@/context/LanguageContext";
import { farmerOrderService } from "@/services/farmerOrderService";
import toast from "react-hot-toast";

interface Transaction {
    id: string;
    description: string;
    amount: string;
    rawAmount: number;
    type: 'credit' | 'debit';
    status: 'Completed' | 'Pending' | 'Failed';
    date: string;
    rawDate: Date;
    partyName: string;
}

export default function PaymentsPage() {
    const { t } = useLanguage();
    const [filter, setFilter] = useState<'Today' | 'Week' | 'Month'>('Month');
    const [searchQuery, setSearchQuery] = useState("");
    const [isSmartFilterActive, setIsSmartFilterActive] = useState(false);
    const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [stats, setStats] = useState({
        totalEarnings: 0,
        pendingPayments: 0,
        balance: 0
    });

    useEffect(() => {
        fetchTransactions();
    }, []);

    const fetchTransactions = async () => {
        setIsLoading(true);
        try {
            const response = await farmerOrderService.getIncomingOrders();
            if (response.success) {
                const orders = response.data;

                // Map orders to transactions
                const txns: Transaction[] = orders.map((order: any) => {
                    const isCredit = true; // Assuming all orders are income for now
                    const amt = Number(order.payableAmount) || 0;

                    let status: Transaction['status'] = 'Pending';
                    if (order.status === 'Completed') status = 'Completed';
                    if (order.status === 'Cancelled' || order.status === 'Rejected') status = 'Failed';

                    return {
                        id: `TXN-${order._id.slice(-6).toUpperCase()}`,
                        description: `Payment for Order #${order._id.slice(-6).toUpperCase()}`,
                        amount: new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amt),
                        rawAmount: amt,
                        type: 'credit',
                        status: status,
                        date: new Date(order.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
                        rawDate: new Date(order.createdAt),
                        partyName: order.buyer?.name || "Unknown Buyer"
                    };
                });

                // Sort by date desc
                txns.sort((a, b) => b.rawDate.getTime() - a.rawDate.getTime());
                setTransactions(txns);

                // Calculate Stats
                const earnings = orders
                    .filter((o: any) => o.status === 'Completed')
                    .reduce((sum: number, o: any) => sum + (Number(o.payableAmount) || 0), 0);

                const pending = orders
                    .filter((o: any) => ['New', 'Accepted', 'In Transit'].includes(o.status))
                    .reduce((sum: number, o: any) => sum + (Number(o.payableAmount) || 0), 0);

                setStats({
                    totalEarnings: earnings,
                    pendingPayments: pending,
                    balance: earnings // Assuming simulated balance = total earnings for now
                });
            }
        } catch (error) {
            console.error("Failed to fetch transactions", error);
            toast.error("Failed to load payments");
        } finally {
            setIsLoading(false);
        }
    };

    const filteredTransactions = useMemo(() => {
        let result = transactions;

        // 1. Text Search
        if (searchQuery) {
            const lowerQuery = searchQuery.toLowerCase();
            result = result.filter(t =>
                t.description.toLowerCase().includes(lowerQuery) ||
                t.id.toLowerCase().includes(lowerQuery) ||
                t.partyName.toLowerCase().includes(lowerQuery)
            );
        }

        // 2. Smart Filter (High Value Credits > 10k)
        if (isSmartFilterActive) {
            result = result.filter(t =>
                t.type === 'credit' && t.rawAmount > 10000
            );
        } else {
            // Time Filter
            const now = new Date();
            const startOfDay = new Date(now.setHours(0, 0, 0, 0));

            if (filter === 'Today') {
                result = result.filter(t => t.rawDate >= startOfDay);
            } else if (filter === 'Week') {
                const startOfWeek = new Date(now.setDate(now.getDate() - 7));
                result = result.filter(t => t.rawDate >= startOfWeek);
            }
            // Month shows all (or limit to 30 days) - let's show all for 'Month' as default
        }

        return result;
    }, [transactions, searchQuery, isSmartFilterActive, filter]);

    const handleSmartFilterToggle = () => {
        setIsSmartFilterActive(!isSmartFilterActive);
        if (!isSmartFilterActive) {
            setFilter('Month');
        }
    };

    const getStatusLabel = (status: Transaction['status']) => {
        switch (status) {
            case 'Completed': return t("payments.status.completed");
            case 'Pending': return t("payments.status.pending");
            case 'Failed': return t("payments.status.failed");
            default: return status;
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    };

    return (
        <div className="p-4 md:p-6 pb-24 space-y-6">
            {/* Header & Controls */}
            <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <Link href="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                            <ArrowLeft className="w-6 h-6" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-black text-gray-900">{t("payments.title")}</h1>
                            <p className="text-sm text-gray-500 font-medium">{t("payments.subtitle")}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
                            {(['Today', 'Week', 'Month'] as const).map((f) => (
                                <button
                                    key={f}
                                    onClick={() => setFilter(f)}
                                    disabled={isSmartFilterActive}
                                    className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${filter === f && !isSmartFilterActive
                                        ? 'bg-white text-gray-900 shadow-sm'
                                        : 'text-gray-500 hover:text-gray-700 disabled:opacity-50'
                                        }`}
                                >
                                    {t(`payments.filter.${f.toLowerCase()}`)}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={handleSmartFilterToggle}
                            className={`px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-sm transition-all border ${isSmartFilterActive
                                ? 'bg-amber-50 text-amber-700 border-amber-200 shadow-amber-100'
                                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                                }`}
                        >
                            {isSmartFilterActive ? <X className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-amber-500" />}
                            <span className="hidden md:inline">{isSmartFilterActive ? t("payments.filter.clear") : t("payments.filter.highValue")}</span>
                        </button>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        <Search className="w-5 h-5" />
                    </div>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t("payments.searchPlaceholder")}
                        className="w-full bg-white border border-gray-200 rounded-xl pl-12 pr-12 py-3.5 text-gray-700 outline-none focus:ring-2 focus:ring-green-500 shadow-sm transition-all"
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery("")}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Wallet & Stats */}
            <div className="grid md:grid-cols-3 gap-6">
                {/* Main Wallet Card */}
                <div className="md:col-span-1 bg-linear-to-br from-green-900 to-green-800 rounded-2xl p-6 text-white shadow-xl shadow-green-900/20 relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-2 opacity-80">
                            <Wallet className="w-4 h-4" />
                            <p className="text-sm font-medium">{t("payments.totalBalance")}</p>
                        </div>
                        <h2 className="text-4xl font-black mb-8 tracking-tight">{formatCurrency(stats.balance)}</h2>

                        <div className="flex gap-3">
                            <button className="flex-1 bg-white text-green-900 py-2.5 rounded-lg font-bold text-sm hover:bg-green-50 transition-colors flex items-center justify-center gap-2">
                                <ArrowUpRight className="w-4 h-4" />
                                {t("payments.withdraw")}
                            </button>
                            <button className="flex-1 bg-green-700/50 text-white py-2.5 rounded-lg font-bold text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                                <ArrowDownLeft className="w-4 h-4" />
                                {t("payments.add")}
                            </button>
                        </div>
                    </div>
                    {/* Decorative Circle */}
                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-linear-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Stats */}
                <div className="md:col-span-2 grid grid-cols-2 gap-4">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600 mb-4">
                            <CheckCircle className="w-6 h-6" />
                        </div>
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">{t("payments.completedEarnings")}</p>
                        <h3 className="text-2xl font-black text-gray-900 mt-1">{formatCurrency(stats.totalEarnings)}</h3>
                        <div className="flex items-center gap-1 text-xs text-green-600 mt-2 font-bold">
                            <TrendingUp className="w-3 h-3" />
                            <span>Lifetime Revenue</span>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 mb-4">
                            <History className="w-6 h-6" />
                        </div>
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">{t("payments.pendingPayments")}</p>
                        <h3 className="text-2xl font-black text-gray-900 mt-1">{formatCurrency(stats.pendingPayments)}</h3>
                        <p className="text-xs text-amber-600 mt-2 font-bold">{t("payments.activeOrder")}</p>
                    </div>
                </div>
            </div>

            {/* Transaction History */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                    <h2 className="font-bold text-lg text-gray-900">{t("payments.history")}</h2>
                    <button className="text-sm font-bold text-blue-600 hover:text-blue-700">{t("payments.download")}</button>
                </div>
                <div className="divide-y divide-gray-100">
                    {isLoading ? (
                        <div className="py-12 flex justify-center text-green-600">
                            <Loader2 className="w-8 h-8 animate-spin" />
                        </div>
                    ) : filteredTransactions.length > 0 ? (
                        filteredTransactions.map((txn) => (
                            <div
                                key={txn.id}
                                onClick={() => setSelectedTransaction(txn)}
                                className="cursor-pointer p-4 hover:bg-gray-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${txn.type === 'credit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                                        }`}>
                                        {txn.type === 'credit' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-sm">{txn.description}</h4>
                                        <p className="text-xs text-gray-500 font-medium">{txn.date} • {txn.partyName}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-3 text-right">
                                        <p className={`font-black whitespace-nowrap ${txn.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                                            {txn.type === 'credit' ? '+' : '-'} {txn.amount}
                                        </p>
                                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${txn.status === 'Completed' ? 'bg-green-50 text-green-600 border border-green-100' :
                                            txn.status === 'Pending' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-red-50 text-red-600 border border-red-100'
                                            }`}>
                                            {getStatusLabel(txn.status)}
                                        </span>
                                    </div>
                                    <button className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-blue-600 transition-colors shrink-0">
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="py-12 flex flex-col items-center justify-center text-gray-400">
                            <span className="text-4xl mb-2 opacity-30">🔍</span>
                            <p className="text-sm font-medium">{t("payments.noTransactions")}</p>
                        </div>
                    )}
                </div>
            </div>
            {/* Transaction Details Modal */}
            {selectedTransaction && (
                <TransactionDetailsModal
                    transaction={selectedTransaction!}
                    onClose={() => setSelectedTransaction(null)}
                />
            )}
        </div>
    );
}
