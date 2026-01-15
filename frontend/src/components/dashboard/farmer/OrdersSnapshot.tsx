"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

interface Order {
    id: string;
    buyerName: string;
    cropName: string;
    quantity: string;
    status: 'New' | 'Accepted' | 'In Transit';
    date: string;
}

const MOCK_ORDERS: Order[] = [
    {
        id: "ORD-001",
        buyerName: "Fresh Mart",
        cropName: "Sharbati Wheat",
        quantity: "50 Quintal",
        status: "New",
        date: "Today, 10:30 AM"
    },
    {
        id: "ORD-002",
        buyerName: "Ramesh Gupta",
        cropName: "Basmati Rice",
        quantity: "12 Quintal",
        status: "Accepted",
        date: "Yesterday"
    },
    {
        id: "ORD-003",
        buyerName: "Kisan Cooperative",
        cropName: "Red Onion",
        quantity: "85 Quintal",
        status: "In Transit",
        date: "11 Jan"
    }
];

export default function OrdersSnapshot() {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-blue-600" /> Recent Orders
                </h2>
                <Link href="/dashboard/orders" className="text-sm font-bold text-green-600 hover:text-green-700 hover:underline">
                    View All Orders →
                </Link>
            </div>

            <div className="divide-y divide-gray-100">
                {MOCK_ORDERS.map((order) => (
                    <div key={order.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-gray-50 transition-colors">
                        <div>
                            <p className="font-bold text-gray-900 text-sm">{order.buyerName}</p>
                            <p className="text-xs text-gray-500 mt-0.5">
                                {order.cropName} • {order.quantity}
                            </p>
                        </div>
                        <div className="text-right">
                            <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${order.status === 'New' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                order.status === 'Accepted' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' :
                                    'bg-purple-50 text-purple-600 border-purple-100'
                                }`}>
                                {order.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
