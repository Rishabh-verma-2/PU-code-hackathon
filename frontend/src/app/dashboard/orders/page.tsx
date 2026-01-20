"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
    Search, Filter, Sparkles, X, ArrowLeft,
    Package, Truck, Store, Clock, MapPin,
    ChevronRight, CheckCircle, AlertCircle
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

// Types
type OrderStatus = 'New' | 'Accepted' | 'In Transit' | 'Completed' | 'Cancelled';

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
    deliveryType: 'Self Pickup' | 'Platform Transport';
    location: string;
}

// Mock Data
const MOCK_ORDERS: Order[] = [
    {
        id: "ORD-1001",
        buyerName: "Fresh Mart",
        cropName: "Sharbati Wheat",
        variety: "Premium Grade A",
        quantity: "50 Quintal",
        price: "₹ 2,450 / Quintal",
        totalAmount: "₹ 1,22,500",
        status: "New",
        date: "Today, 10:30 AM",
        deliveryType: "Platform Transport",
        location: "Pune, Maharashtra"
    },
    {
        id: "ORD-1002",
        buyerName: "Ramesh Gupta",
        cropName: "Basmati Rice",
        variety: "1121 Steam",
        quantity: "12 Quintal",
        price: "₹ 3,800 / Quintal",
        totalAmount: "₹ 45,600",
        status: "Accepted",
        date: "Yesterday, 2:15 PM",
        deliveryType: "Self Pickup",
        location: "Nashik, Maharashtra"
    },
    {
        id: "ORD-1003",
        buyerName: "Kisan Cooperative",
        cropName: "Red Onion",
        variety: "Nashik Red",
        quantity: "85 Quintal",
        price: "₹ 2,200 / Quintal",
        totalAmount: "₹ 1,87,000",
        status: "In Transit",
        date: "11 Jan 2025",
        deliveryType: "Platform Transport",
        location: "Mumbai, Maharashtra"
    },
    {
        id: "ORD-1004",
        buyerName: "Organo Foods",
        cropName: "Fresh Potato",
        variety: "Indore 3797",
        quantity: "100 Quintal",
        price: "₹ 1,800 / Quintal",
        totalAmount: "₹ 1,80,000",
        status: "Completed",
        date: "05 Jan 2025",
        deliveryType: "Platform Transport",
        location: "Nagpur, Maharashtra"
    },
    {
        id: "ORD-1005",
        buyerName: "Local Mandi Agent",
        cropName: "Soybean",
        variety: "Yellow Gold",
        quantity: "20 Quintal",
        price: "₹ 4,100 / Quintal",
        totalAmount: "₹ 82,000",
        status: "Cancelled",
        date: "02 Jan 2025",
        deliveryType: "Self Pickup",
        location: "District Mandi"
    },
    {
        id: "ORD-1006",
        buyerName: "City Supermarket",
        cropName: "Tomato",
        variety: "Hybrid Red",
        quantity: "40 Crates",
        price: "₹ 850 / Crate",
        totalAmount: "₹ 34,000",
        status: "New",
        date: "Just now",
        deliveryType: "Platform Transport",
        location: "Pune, Maharashtra"
    }
];

import OrderBillModal from "@/components/dashboard/farmer/OrderBillModal";
import OrderDetailsModal from "@/components/dashboard/farmer/OrderDetailsModal";

export default function OrdersPage() {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState<OrderStatus | 'All'>('New');
    const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
    const [searchQuery, setSearchQuery] = useState("");
    const [isSmartFilterActive, setIsSmartFilterActive] = useState(false);

    const [selectedOrderForBill, setSelectedOrderForBill] = useState<Order | null>(null);
    const [selectedOrderForDetails, setSelectedOrderForDetails] = useState<Order | null>(null);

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

            // Smart Filter (Priority: New/Accepted AND Amount > 50,000)
            const amount = parseInt(order.totalAmount.replace(/[₹,]/g, ''));
            const matchesSmart = !isSmartFilterActive || (
                (order.status === 'New' || order.status === 'Accepted') && amount > 50000
            );

            return matchesTab && matchesSearch && matchesSmart;
        });
    }, [orders, activeTab, searchQuery, isSmartFilterActive]);

    const handleSmartFilterToggle = () => {
        if (isSmartFilterActive) {
            setIsSmartFilterActive(false);
        } else {
            setActiveTab('All'); // Switch to All to show priority items across statuses
            setIsSmartFilterActive(true);
        }
    };

    const handleAccept = (id: string) => {
        setOrders(orders.map(o => o.id === id ? { ...o, status: 'Accepted' } : o));
    };

    const handleReject = (id: string) => {
        if (confirm('Are you sure you want to reject this order?')) {
            setOrders(orders.map(o => o.id === id ? { ...o, status: 'Cancelled' } : o));
        }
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

                    <button
                        onClick={handleSmartFilterToggle}
                        className={`px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-sm transition-all border ${isSmartFilterActive
                            ? 'bg-amber-50 text-amber-700 border-amber-200 shadow-amber-100'
                            : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                            }`}
                    >
                        {isSmartFilterActive ? <X className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-amber-500" />}
                        <span>{isSmartFilterActive ? t("orders.filter.priorityOn") : t("orders.filter.priorityOff")}</span>
                    </button>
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
                        placeholder={t("orders.search")}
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
                        <div key={order.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                            <div className="p-5">
                                <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                                            {order.buyerName.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">{order.buyerName}</h3>
                                            <p className="text-xs text-gray-500">{order.location}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-gray-400 font-medium">{order.date}</span>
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
                                        <p className="text-[10px] text-gray-500">({order.price})</p>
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

                                {order.status === 'New' && (
                                    <div className="flex gap-3 justify-end pt-2 border-t border-gray-50">
                                        <button
                                            onClick={() => setSelectedOrderForDetails(order)}
                                            className="px-6 py-2 rounded-lg border border-gray-200 text-gray-700 font-bold hover:bg-gray-50 hover:text-blue-600 transition-colors text-sm flex items-center gap-2"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                            {t("orders.card.viewInfo")}
                                        </button>
                                        <button
                                            onClick={() => handleReject(order.id)}
                                            className="px-6 py-2 rounded-lg border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 hover:text-red-500 transition-colors text-sm"
                                        >
                                            {t("orders.card.reject")}
                                        </button>
                                        <button
                                            onClick={() => handleAccept(order.id)}
                                            className="px-6 py-2 rounded-lg bg-[#00b207] text-white font-bold hover:bg-[#009906] transition-colors shadow-lg shadow-green-500/20 text-sm"
                                        >
                                            {t("orders.card.accept")}
                                        </button>
                                    </div>
                                )}

                                {(order.status === 'Accepted' || order.status === 'Completed') && (
                                    <div className="flex gap-3 justify-end pt-2 border-t border-gray-50">
                                        <button
                                            onClick={() => setSelectedOrderForBill(order)}
                                            className="px-6 py-2 rounded-lg border border-gray-200 text-gray-700 font-bold hover:bg-gray-50 hover:text-green-600 transition-colors text-sm flex items-center gap-2"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                            {t("orders.card.viewBill")}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-20 flex flex-col items-center justify-center text-gray-400 bg-white rounded-xl border border-gray-100">
                        <span className="text-4xl mb-4 opacity-50">📦</span>
                        <p className="text-lg font-medium">{t("orders.noOrders")}</p>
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
