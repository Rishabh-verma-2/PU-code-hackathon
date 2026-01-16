"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Filter, ArrowUpRight, Truck, Package, CheckCircle, Clock, AlertCircle, MoreVertical, FileText, ChevronLeft } from "lucide-react";
import OrderDetailsModal from "@/components/dashboard/buyer/OrderDetailsModal";

// Mock Data for Orders
const ORDERS = [
    {
        id: "ORD-2025-001",
        crop: "Sharbati Wheat",
        seller: "Ramesh Kumar",
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=200",
        amount: "₹ 12,250",
        quantity: "5 Quintal",
        date: "15 Jan 2025",
        status: "Processing",
        deliveryDate: "20 Jan 2025"
    },
    {
        id: "ORD-2025-002",
        crop: "Nashik Red Onion",
        seller: "Suresh Patil",
        image: "https://images.unsplash.com/photo-1620574387735-3624d75b2dbc?auto=format&fit=crop&q=80&w=200",
        amount: "₹ 8,800",
        quantity: "4 Quintal",
        date: "14 Jan 2025",
        status: "Shipped",
        deliveryDate: "18 Jan 2025"
    },
    {
        id: "ORD-2024-089",
        crop: "Basmati Rice",
        seller: "Punjab Agro",
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=200",
        amount: "₹ 45,600",
        quantity: "12 Quintal",
        date: "20 Dec 2024",
        status: "Delivered",
        deliveryDate: "25 Dec 2024"
    },
    {
        id: "ORD-2024-072",
        crop: "Organic Soybean",
        seller: "Natural Farms",
        image: "https://plus.unsplash.com/premium_photo-1675237626068-78c4308ebf63?auto=format&fit=crop&q=80&w=200",
        amount: "₹ 16,800",
        quantity: "4 Quintal",
        date: "10 Dec 2024",
        status: "Cancelled",
        deliveryDate: "-"
    }
];

export default function BuyerOrdersPage() {
    const [activeTab, setActiveTab] = useState<'Active' | 'Completed' | 'Cancelled'>('Active');
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedOrder, setSelectedOrder] = useState<any>(null);

    const filteredOrders = ORDERS.filter(order => {
        // Filter by tab status
        if (activeTab === 'Active' && !['Processing', 'Shipped'].includes(order.status)) return false;
        if (activeTab === 'Completed' && order.status !== 'Delivered') return false;
        if (activeTab === 'Cancelled' && order.status !== 'Cancelled') return false;

        // Filter by search query
        if (searchQuery && !order.crop.toLowerCase().includes(searchQuery.toLowerCase()) && !order.id.toLowerCase().includes(searchQuery.toLowerCase())) return false;

        return true;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Processing': return 'bg-blue-100 text-blue-700';
            case 'Shipped': return 'bg-orange-100 text-orange-700';
            case 'Delivered': return 'bg-green-100 text-green-700';
            case 'Cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Processing': return <Clock className="w-4 h-4" />;
            case 'Shipped': return <Truck className="w-4 h-4" />;
            case 'Delivered': return <CheckCircle className="w-4 h-4" />;
            case 'Cancelled': return <AlertCircle className="w-4 h-4" />;
            default: return <Package className="w-4 h-4" />;
        }
    };

    return (
        <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto pb-24">
            <OrderDetailsModal
                isOpen={!!selectedOrder}
                onClose={() => setSelectedOrder(null)}
                order={selectedOrder}
            />
            {/* Header */}
            <div className="flex items-center gap-3">
                <Link href="/dashboard/buyer" className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors text-slate-500 hover:text-slate-700">
                    <ChevronLeft className="w-6 h-6" />
                </Link>
                <div>
                    <h1 className="text-3xl font-black text-slate-800">My Orders</h1>
                    <p className="text-slate-500 mt-1">Track and manage your crop purchases</p>
                </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                {/* Tabs */}
                <div className="flex bg-gray-100 p-1 rounded-xl w-full md:w-auto">
                    {(['Active', 'Completed', 'Cancelled'] as const).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === tab ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="relative w-full md:w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search by crop or Order ID..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm font-medium"
                    />
                </div>
            </div>

            {/* Orders List */}
            <div className="space-y-4">
                {filteredOrders.length > 0 ? (
                    filteredOrders.map((order) => (
                        <div key={order.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                            <div className="flex flex-col md:flex-row gap-6">
                                {/* Image */}
                                <div className="relative w-full md:w-32 aspect-[4/3] md:aspect-square rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                                    <Image
                                        src={order.image}
                                        alt={order.crop}
                                        fill
                                        className="object-cover"
                                        unoptimized
                                    />
                                </div>

                                {/* Details */}
                                <div className="flex-1 flex flex-col justify-between">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 ${getStatusColor(order.status)}`}>
                                                    {getStatusIcon(order.status)}
                                                    {order.status}
                                                </span>
                                                <span className="text-xs text-gray-400 font-medium">#{order.id}</span>
                                            </div>
                                            <h3 className="text-lg font-bold text-gray-900">{order.crop}</h3>
                                            <p className="text-sm text-gray-500 font-medium">Sold by {order.seller}</p>
                                        </div>
                                        <p className="text-sm text-gray-400">{order.date}</p>
                                    </div>

                                    <div className="mt-4 md:mt-0 flex flex-wrap items-end justify-between gap-4">
                                        <div className="flex gap-8">
                                            <div>
                                                <p className="text-xs text-gray-400 font-bold uppercase">Total Amount</p>
                                                <p className="text-lg font-black text-gray-900">{order.amount}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400 font-bold uppercase">Quantity</p>
                                                <p className="text-sm font-bold text-gray-700 mt-1">{order.quantity}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400 font-bold uppercase">Estimated Delivery</p>
                                                <p className="text-sm font-bold text-gray-700 mt-1">{order.deliveryDate}</p>
                                            </div>
                                        </div>

                                        <div className="flex gap-3 w-full md:w-auto items-center">
                                            {(order.status === 'Processing' || order.status === 'Shipped') && (
                                                <Link
                                                    href={`/dashboard/buyer/orders/${order.id}/track`}
                                                    className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm shadow-blue-200"
                                                >
                                                    <Truck className="w-4 h-4" />
                                                    Track Order
                                                </Link>
                                            )}
                                            <button
                                                onClick={() => setSelectedOrder(order)}
                                                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm"
                                            >
                                                <FileText className="w-4 h-4 text-gray-500" />
                                                Order Details
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                        <div className="bg-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-sm">
                            <Package className="w-8 h-8 text-gray-300" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">No orders found</h3>
                        <p className="text-gray-500 text-sm mt-1">Try changing the filter or search term</p>
                    </div>
                )}
            </div>
        </div>
    );
}
