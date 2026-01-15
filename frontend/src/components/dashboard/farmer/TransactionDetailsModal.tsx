
import { X, Download, Share2, Printer, CheckCircle, AlertCircle, Clock } from "lucide-react";

interface Transaction {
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
    if (!transaction) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <h3 className="font-bold text-gray-900">Transaction Details</h3>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-gray-200 rounded-full text-gray-500 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6">
                    <div className="flex flex-col items-center mb-8">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${transaction.type === 'credit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                            }`}>
                            <span className="text-2xl font-bold">
                                {transaction.type === 'credit' ? '+' : '-'}
                            </span>
                        </div>
                        <h2 className={`text-3xl font-black ${transaction.type === 'credit' ? 'text-green-600' : 'text-gray-900'
                            }`}>
                            {transaction.amount}
                        </h2>
                        <span className={`mt-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide flex items-center gap-1 ${transaction.status === 'Completed' ? 'bg-green-50 text-green-600 border border-green-100' :
                                transaction.status === 'Pending' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                                    'bg-red-50 text-red-600 border border-red-100'
                            }`}>
                            {transaction.status === 'Completed' && <CheckCircle className="w-3 h-3" />}
                            {transaction.status === 'Pending' && <Clock className="w-3 h-3" />}
                            {transaction.status === 'Failed' && <AlertCircle className="w-3 h-3" />}
                            {transaction.status}
                        </span>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between py-3 border-b border-gray-50">
                            <span className="text-sm text-gray-500">Transaction ID</span>
                            <span className="text-sm font-mono font-medium text-gray-900">{transaction.id}</span>
                        </div>
                        <div className="flex justify-between py-3 border-b border-gray-50">
                            <span className="text-sm text-gray-500">Date & Time</span>
                            <span className="text-sm font-medium text-gray-900">{transaction.date}</span>
                        </div>
                        <div className="flex justify-between py-3 border-b border-gray-50">
                            <span className="text-sm text-gray-500">Party Name</span>
                            <span className="text-sm font-medium text-gray-900">{transaction.partyName}</span>
                        </div>
                        <div className="py-3">
                            <span className="text-sm text-gray-500 block mb-1">Description</span>
                            <p className="text-sm font-medium text-gray-900 leading-relaxed">
                                {transaction.description}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer / Actions */}
                <div className="p-4 bg-gray-50 border-t border-gray-100 grid grid-cols-2 gap-3">
                    <button className="flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                        <Download className="w-4 h-4" />
                        Receipt
                    </button>
                    <button className="flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                        <Share2 className="w-4 h-4" />
                        Share
                    </button>
                </div>
            </div>
        </div>
    );
}
