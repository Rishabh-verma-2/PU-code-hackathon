"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
    Search, Filter, Sparkles, X, ArrowLeft,
    Package, Truck, Store, Clock, MapPin,
    ChevronRight, CheckCircle, AlertCircle, Calendar, Download, FileText
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { farmerOrderService } from "@/services/farmerOrderService";
import toast from "react-hot-toast";

import OrderBillModal from "@/components/dashboard/farmer/OrderBillModal";
import OrderDetailsModal from "@/components/dashboard/farmer/OrderDetailsModal";

// Types
type OrderStatus = 'New' | 'Accepted' | 'In Transit' | 'Completed' | 'Cancelled' | 'Rejected';

interface Order {
    id: string;
    buyerName: string;
    cropName: string;
    variety: string;
    quantity: string;
    price: string;
    totalAmount: string;
    status: OrderStatus;
    date: string;
    rawDate: Date; // For sorting/filtering
    deliveryType: 'Self Pickup' | 'Platform Transport';
    location: string;
    paymentStatus: string;
}

export default function OrdersPage() {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState<OrderStatus | 'All'>('New');
    const [orders, setOrders] = useState<Order[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isSmartFilterActive, setIsSmartFilterActive] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [dateFilter, setDateFilter] = useState(""); // YYYY-MM-DD

    const [selectedOrderForBill, setSelectedOrderForBill] = useState<Order | null>(null);
    const [selectedOrderForDetails, setSelectedOrderForDetails] = useState<Order | null>(null);

    // Fetch Orders
    const fetchOrders = async () => {
        setIsLoading(true);
        try {
            const response = await farmerOrderService.getIncomingOrders();
            if (response.success) {
                const mappedOrders = response.data.map((order: any) => ({
                    id: order._id,
                    buyerName: order.buyer?.name || "Unknown Buyer",
                    cropName: order.commodityName || order.listing?.commodity || "Crop",
                    variety: order.variety || order.listing?.variety || "Standard",
                    quantity: `${order.quantity} Quintal`,
                    price: `₹ ${order.pricePerUnit} / Quintal`,
                    totalAmount: `₹ ${order.totalAmount}`,
                    status: order.status,
                    date: new Date(order.createdAt).toLocaleDateString() + ", " + new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    rawDate: new Date(order.createdAt),
                    deliveryType: order.deliveryType || "Platform Transport",
                    location: typeof order.deliveryAddress === 'string' ? order.deliveryAddress : "Location not available",
                    paymentStatus: order.paymentStatus || "Pending"
                }));
                // Sort by date desc
                setOrders(mappedOrders.sort((a: any, b: any) => b.rawDate.getTime() - a.rawDate.getTime()));
            }
        } catch (error) {
            console.error("Failed to fetch orders", error);
            toast.error("Failed to load orders");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // Advanced Filtering Logic
    const filteredOrders = useMemo(() => {
        return orders.filter(order => {
            // Tab Filter
            const matchesTab = activeTab === 'All' || order.status === activeTab;

            // Search Filter
            const lowerQuery = searchQuery.toLowerCase();
            const matchesSearch =
                order.id.toLowerCase().includes(lowerQuery) ||
                order.buyerName.toLowerCase().includes(lowerQuery) ||
                order.cropName.toLowerCase().includes(lowerQuery) ||
                order.location.toLowerCase().includes(lowerQuery);

            // Date Filter
            let matchesDate = true;
            if (dateFilter) {
                const orderDate = order.rawDate.toISOString().split('T')[0];
                matchesDate = orderDate === dateFilter;
            }

            // Smart Filter (Priority: New/Accepted AND Amount > 50,000)
            const amount = parseInt(order.totalAmount.replace(/[₹,]/g, '') || '0');
            const matchesSmart = !isSmartFilterActive || (
                (order.status === 'New' || order.status === 'Accepted') && amount > 50000
            );

            return matchesTab && matchesSearch && matchesSmart && matchesDate;
        });
    }, [orders, activeTab, searchQuery, isSmartFilterActive, dateFilter]);

    const handleSmartFilterToggle = () => {
        if (isSmartFilterActive) {
            setIsSmartFilterActive(false);
        } else {
            setActiveTab('All');
            setIsSmartFilterActive(true);
        }
    };

    const updateStatus = async (id: string, newStatus: string, successMsg: string) => {
        try {
            await farmerOrderService.updateOrderStatus(id, newStatus);
            toast.success(successMsg);
            fetchOrders();
        } catch (error: any) {
            toast.error(error.message || `Failed to update order to ${newStatus}`);
        }
    };

    const handleAccept = (id: string) => updateStatus(id, 'Accepted', "Order Accepted ✅");
    const handleReject = (id: string) => {
        if (confirm('Are you sure you want to reject this order?')) {
            updateStatus(id, 'Rejected', "Order Rejected ❌");
        }
    };
    const handleDispatch = (id: string) => updateStatus(id, 'In Transit', "Order Dispatched 🚚");
    const handleComplete = (id: string) => updateStatus(id, 'Completed', "Order Completed 🎉");

    const handleExport = () => {
        if (filteredOrders.length === 0) {
            toast.error("No orders to export");
            return;
        }

        const headers = ["Order ID", "Date", "Buyer", "Crop", "Quantity", "Total Amount", "Status", "Payment"];
        const rows = filteredOrders.map(o => [
            o.id,
            o.date,
            o.buyerName,
            o.cropName,
            o.quantity,
            o.totalAmount,
            o.status,
            o.paymentStatus
        ]);

        const csvContent = "data:text/csv;charset=utf-8,"
            + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `orders_export_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success("Orders exported successfully");
    };

    const tabs: { label: string; value: OrderStatus }[] = [
        { label: t("orders.tab.new"), value: "New" },
        { label: t("orders.tab.accepted"), value: "Accepted" },
        { label: t("orders.tab.inTransit"), value: "In Transit" },
        { label: t("orders.tab.completed"), value: "Completed" },
        { label: t("orders.tab.cancelled"), value: "Cancelled" },
    ];

    const getStatusLabel = (status: OrderStatus) => {
        switch (status) {
            case 'New': return t("orders.status.new");
            case 'Accepted': return t("orders.status.accepted");
            case 'In Transit': return t("orders.status.inTransit");
            case 'Completed': return t("orders.status.completed");
            case 'Cancelled': return t("orders.status.cancelled");
            case 'Rejected': return "Rejected";
            default: return status;
        }
    };

    const getDeliveryLabel = (type: string) => {
        if (type === 'Platform Transport') return t("orders.delivery.platform");
        if (type === 'Self Pickup') return t("orders.delivery.self");
        return type;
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
                            <h1 className="text-2xl font-black text-gray-900">{t("orders.title")}</h1>
                            <p className="text-sm text-gray-500 font-medium">{t("orders.subtitle")}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleExport}
                            className="px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-sm transition-all bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 text-sm"
                        >
                            <Download className="w-4 h-4" />
                            <span className="hidden sm:inline">Export CSV</span>
                        </button>

                        <button
                            onClick={handleSmartFilterToggle}
                            className={`px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-sm transition-all border text-sm ${isSmartFilterActive
                                ? 'bg-amber-50 text-amber-700 border-amber-200 shadow-amber-100'
                                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                                }`}
                        >
                            {isSmartFilterActive ? <X className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-amber-500" />}
                            <span className="hidden sm:inline">{isSmartFilterActive ? "Clear Priority" : "Priority View"}</span>
                        </button>
                    </div>
                </div>

                {/* Filters Row */}
                <div className="flex flex-col sm:flex-row gap-4">
                    {/* Search Bar */}
                    <div className="relative flex-1">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                            <Search className="w-5 h-5" />
                        </div>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={t("orders.search")}
                            className="w-full bg-white border border-gray-200 rounded-xl pl-12 pr-12 py-3 text-gray-700 outline-none focus:ring-2 focus:ring-green-500 shadow-sm transition-all"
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

                    {/* Date Picker */}
                    <div className="relative sm:w-48">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                            <Calendar className="w-4 h-4" />
                        </div>
                        <input
                            type="date"
                            value={dateFilter}
                            onChange={(e) => setDateFilter(e.target.value)}
                            className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-3 py-3 text-sm font-medium text-gray-700 outline-none focus:ring-2 focus:ring-green-500 shadow-sm transition-all"
                        />
                        {dateFilter && (
                            <button
                                onClick={() => setDateFilter("")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex overflow-x-auto pb-2 scrollbar-hide border-b border-gray-100 gap-6">
                {tabs.map((tab) => (
                    <button
                        key={tab.value}
                        onClick={() => setActiveTab(tab.value)}
                        className={`pb-3 text-sm font-bold whitespace-nowrap transition-colors relative ${activeTab === tab.value
                            ? "text-green-600"
                            : "text-gray-400 hover:text-gray-600"
                            }`}
                    >
                        {tab.label}
                        {activeTab === tab.value && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600 rounded-t-full"></div>
                        )}
                        <span className={`ml-2 text-xs py-0.5 px-1.5 rounded-full ${activeTab === tab.value ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                            }`}>
                            {orders.filter(o => o.status === tab.value).length}
                        </span>
                    </button>
                ))}
            </div>

            {/* Orders List */}
            <div className="space-y-4">
                {filteredOrders.length > 0 ? (
                    filteredOrders.map(order => (
                        <div key={order.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
                            <div className="p-5">
                                <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg group-hover:bg-blue-200 transition-colors">
                                            {order.buyerName.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900 leading-tight">{order.buyerName}</h3>
                                            <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                                                <MapPin className="w-3 h-3" />
                                                {order.location}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2 justify-end">
                                        <span className="text-xs text-gray-400 font-medium whitespace-nowrap">{order.date}</span>
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${order.status === 'New' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                            order.status === 'Accepted' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' :
                                                order.status === 'In Transit' ? 'bg-purple-50 text-purple-600 border-purple-100' :
                                                    order.status === 'Completed' ? 'bg-green-50 text-green-600 border-green-100' :
                                                        'bg-red-50 text-red-600 border-red-100'
                                            }`}>
                                            {getStatusLabel(order.status)}
                                        </span>
                                    </div>
                                </div>

                                <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                    <div>
                                        <p className="text-xs text-gray-400 font-medium mb-1">{t("orders.card.crop")}</p>
                                        <p className="text-sm font-bold text-gray-800">{order.cropName}</p>
                                        <p className="text-xs text-gray-500">{order.variety}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 font-medium mb-1">{t("orders.card.quantity")}</p>
                                        <p className="text-sm font-bold text-gray-800">{order.quantity}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 font-medium mb-1">{t("orders.card.amount")}</p>
                                        <p className="text-sm font-bold text-gray-900">{order.totalAmount}</p>
                                        <span className={`text-[10px] px-1.5 py-0.5 rounded ${order.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'
                                            }`}>
                                            {order.paymentStatus}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 font-medium mb-1">{t("orders.card.delivery")}</p>
                                        <div className="flex items-center gap-1.5">
                                            {order.deliveryType === 'Platform Transport' ? (
                                                <Truck className="w-4 h-4 text-gray-600" />
                                            ) : (
                                                <Store className="w-4 h-4 text-gray-600" />
                                            )}
                                            <p className="text-sm font-medium text-gray-700">{getDeliveryLabel(order.deliveryType)}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions Toolbar */}
                                <div className="flex flex-wrap gap-2 justify-end pt-3 border-t border-gray-100">
                                    <button
                                        onClick={() => setSelectedOrderForDetails(order)}
                                        className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 hover:text-blue-600 transition-colors text-xs flex items-center gap-1.5"
                                    >
                                        <FileText className="w-3.5 h-3.5" />
                                        {t("orders.card.viewInfo")}
                                    </button>

                                    {order.status === 'New' && (
                                        <>
                                            <button
                                                onClick={() => handleReject(order.id)}
                                                className="px-4 py-2 rounded-lg border border-red-100 bg-red-50 text-red-600 font-bold hover:bg-red-100 transition-colors text-xs"
                                            >
                                                {t("orders.card.reject")}
                                            </button>
                                            <button
                                                onClick={() => handleAccept(order.id)}
                                                className="px-4 py-2 rounded-lg bg-[#00b207] text-white font-bold hover:bg-[#009906] transition-colors shadow-sm text-xs flex items-center gap-1.5"
                                            >
                                                <CheckCircle className="w-3.5 h-3.5" />
                                                {t("orders.card.accept")}
                                            </button>
                                        </>
                                    )}

                                    {order.status === 'Accepted' && (
                                        <>
                                            <button
                                                onClick={() => setSelectedOrderForBill(order)}
                                                className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition-colors text-xs"
                                            >
                                                {t("orders.card.viewBill")}
                                            </button>
                                            <button
                                                onClick={() => handleDispatch(order.id)}
                                                className="px-4 py-2 rounded-lg bg-purple-600 text-white font-bold hover:bg-purple-700 transition-colors shadow-sm text-xs flex items-center gap-1.5"
                                            >
                                                <Truck className="w-3.5 h-3.5" />
                                                Dispatch Order
                                            </button>
                                        </>
                                    )}

                                    {order.status === 'In Transit' && (
                                        <button
                                            onClick={() => handleComplete(order.id)}
                                            className="px-4 py-2 rounded-lg bg-green-600 text-white font-bold hover:bg-green-700 transition-colors shadow-sm text-xs flex items-center gap-1.5"
                                        >
                                            <CheckCircle className="w-3.5 h-3.5" />
                                            Mark Completed
                                        </button>
                                    )}

                                    {order.status === 'Completed' && (
                                        <button
                                            onClick={() => setSelectedOrderForBill(order)}
                                            className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition-colors text-xs"
                                        >
                                            Download Invoice
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-20 flex flex-col items-center justify-center text-gray-400 bg-white rounded-xl border border-gray-100">
                        <span className="text-4xl mb-4 opacity-50">📦</span>
                        <p className="text-lg font-medium">{t("orders.noOrders")}</p>
                        {activeTab !== 'All' && (
                            <button
                                onClick={() => setActiveTab('All')}
                                className="mt-4 text-sm font-bold text-green-600 hover:underline"
                            >
                                View All Orders
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Bill Modal */}
            {selectedOrderForBill && (
                <OrderBillModal
                    order={selectedOrderForBill}
                    onClose={() => setSelectedOrderForBill(null)}
                />
            )}

            {/* Order Details Modal */}
            {selectedOrderForDetails && (
                <OrderDetailsModal
                    order={selectedOrderForDetails}
                    onClose={() => setSelectedOrderForDetails(null)}
                />
            )}
        </div>
    );
}
