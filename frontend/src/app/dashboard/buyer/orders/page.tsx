"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Filter, ArrowUpRight, Truck, Package, CheckCircle, Clock, AlertCircle, MoreVertical, FileText, ChevronLeft } from "lucide-react";
import OrderDetailsModal from "@/components/dashboard/buyer/OrderDetailsModal";
import { orderService } from "@/services/orderService";
import { format } from "date-fns";

export default function BuyerOrdersPage() {
    const [activeTab, setActiveTab] = useState<'Active' | 'Completed' | 'Cancelled'>('Active');
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedOrder, setSelectedOrder] = useState<any>(null);
    const [orders, setOrders] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await orderService.getMyOrders();
                if (response.success) {
                    // Map backend data to UI format
                    const mappedOrders = response.orders.map((order: any) => ({
                        id: order._id,
                        displayId: `ORD-${order._id.slice(-6).toUpperCase()}`,
                        crop: order.commodityName || "Crop",
                        seller: order.seller?.name || "Farmer",
                        image: order.listing?.images?.[0] || "/placeholder-crop.jpg",
                        amount: `₹ ${order.payableAmount || order.totalAmount}`,
                        quantity: `${order.quantity} Quintal`,
                        // Format date if possible, else use raw
                        date: order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : "Date",
                        status: order.status || "New",
                        deliveryDate: order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : "Pending",
                        fullOrder: order // Store full object for modal if needed
                    }));
                    setOrders(mappedOrders);
                }
            } catch (error) {
                console.error("Failed to fetch orders", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const filteredOrders = orders.filter(order => {
        // Filter by tab status
        if (activeTab === 'Active' && !['New', 'Accepted', 'Processing', 'Shipped', 'In Transit'].includes(order.status)) return false;
        if (activeTab === 'Completed' && !['Delivered', 'Completed'].includes(order.status)) return false;
        if (activeTab === 'Cancelled' && !['Cancelled', 'Rejected'].includes(order.status)) return false;

        // Filter by search query
        if (searchQuery &&
            !order.crop.toLowerCase().includes(searchQuery.toLowerCase()) &&
            !order.displayId.toLowerCase().includes(searchQuery.toLowerCase())
        ) return false;

        return true;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'New': return 'bg-purple-100 text-purple-700';
            case 'Accepted': return 'bg-blue-100 text-blue-700';
            case 'Processing': return 'bg-blue-100 text-blue-700';
            case 'Shipped': return 'bg-orange-100 text-orange-700';
            case 'In Transit': return 'bg-yellow-100 text-yellow-800';
            case 'Delivered': return 'bg-green-100 text-green-700';
            case 'Completed': return 'bg-green-100 text-green-700';
            case 'Cancelled': return 'bg-red-100 text-red-700';
            case 'Rejected': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'New': return <Clock className="w-4 h-4" />;
            case 'Accepted': return <Package className="w-4 h-4" />;
            case 'Processing': return <Package className="w-4 h-4" />;
            case 'Shipped': return <Truck className="w-4 h-4" />;
            case 'In Transit': return <Truck className="w-4 h-4" />;
            case 'Delivered': return <CheckCircle className="w-4 h-4" />;
            case 'Completed': return <CheckCircle className="w-4 h-4" />;
            case 'Cancelled': return <AlertCircle className="w-4 h-4" />;
            case 'Rejected': return <AlertCircle className="w-4 h-4" />;
            default: return <Package className="w-4 h-4" />;
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen pb-20">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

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
                                                <span className="text-xs text-gray-400 font-medium">#{order.displayId}</span>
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
