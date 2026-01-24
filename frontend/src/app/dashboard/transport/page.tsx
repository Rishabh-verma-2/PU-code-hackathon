"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { farmerOrderService } from "@/services/farmerOrderService";
import { ArrowLeft, Truck, MapPin, Package, CheckCircle, Clock } from "lucide-react";
import DispatchModal from "@/components/dashboard/farmer/DispatchModal";
import toast from "react-hot-toast";

export default function TransportPage() {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState<'Pending' | 'Active'>('Pending');
    const [orders, setOrders] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedOrderForDispatch, setSelectedOrderForDispatch] = useState<any | null>(null);

    const fetchOrders = async () => {
        setIsLoading(true);
        try {
            const response = await farmerOrderService.getIncomingOrders();
            if (response.success) {
                setOrders(response.data);
            }
        } catch (error) {
            console.error("Failed to fetch orders for transport", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateStatus = async (id: string, newStatus: string, successMsg: string, data?: any) => {
        try {
            await farmerOrderService.updateOrderStatus(id, newStatus, data);
            toast.success(successMsg);
            fetchOrders();
        } catch (error: any) {
            toast.error(error.message || `Failed to update order`);
        }
    };

    const confirmDispatch = async (details: any) => {
        if (selectedOrderForDispatch) {
            await updateStatus(selectedOrderForDispatch._id, 'In Transit', "Order Dispatched 🚚", details);
            setSelectedOrderForDispatch(null);
        }
    };

    // Filter Logic
    const displayedOrders = activeTab === 'Pending'
        ? orders.filter(o => o.status === 'Accepted') // Ready for dispatch
        : orders.filter(o => o.status === 'In Transit' || o.status === 'Completed');

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'Accepted': return "Ready for Dispatch";
            case 'In Transit': return t("transport.status.inTransit");
            case 'Completed': return t("transport.status.delivered");
            default: return status;
        }
    };

    return (
        <div className="p-4 md:p-6 pb-24 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Link href="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                        <ArrowLeft className="w-6 h-6" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{t("transport.title")}</h1>
                        <p className="text-sm text-gray-500">{t("transport.subtitle")}</p>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b border-gray-100">
                <button
                    onClick={() => setActiveTab('Pending')}
                    className={`pb-3 px-1 text-sm font-bold border-b-2 transition-colors ${activeTab === 'Pending' ? 'border-green-600 text-green-600' : 'border-transparent text-gray-400 hover:text-gray-600'
                        }`}
                >
                    {t("transport.tab.pending")} ({orders.filter(o => o.status === 'Accepted').length})
                </button>
                <button
                    onClick={() => setActiveTab('Active')}
                    className={`pb-3 px-1 text-sm font-bold border-b-2 transition-colors ${activeTab === 'Active' ? 'border-green-600 text-green-600' : 'border-transparent text-gray-400 hover:text-gray-600'
                        }`}
                >
                    {t("transport.tab.active")} ({orders.filter(o => o.status === 'In Transit' || o.status === 'Completed').length})
                </button>
            </div>

            <div className="space-y-4">
                {displayedOrders.length > 0 ? (
                    displayedOrders.map(order => (
                        <div key={order._id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                            <div className="p-5">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-bold text-gray-900 text-lg">{order.buyer?.name || "Unknown Buyer"}</h3>
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border ${order.status === 'Accepted' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' :
                                                order.status === 'In Transit' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                                    'bg-green-50 text-green-600 border-green-100'
                                                }`}>
                                                {getStatusLabel(order.status)}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-500 flex items-center gap-1">
                                            <MapPin className="w-4 h-4" />
                                            {order.deliveryAddress || "Location not specified"}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-gray-900">OD-{order._id.slice(-6).toUpperCase()}</p>
                                        <p className="text-xs text-gray-400">{t("transport.card.orderId")}</p>
                                    </div>
                                </div>

                                <div className="bg-gray-50 rounded-lg p-4 grid md:grid-cols-2 gap-6">
                                    {/* Order Details */}
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-xs text-gray-400 font-bold uppercase">{t("transport.card.shipmentContent")}</p>
                                            <p className="text-sm font-medium text-gray-800">{order.commodityName} • {order.quantity} {order.unit || 'Quintal'}</p>
                                        </div>

                                        {/* Logistics Link: Only show if assigned */}
                                        {order.logisticsDetails && (
                                            <div>
                                                <p className="text-xs text-gray-400 font-bold uppercase text-blue-600">Dispatched At</p>
                                                <p className="text-sm font-bold text-gray-900">
                                                    {new Date(order.logisticsDetails.dispatchedAt).toLocaleString()}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Logistics Details */}
                                    <div className="space-y-3 border-l md:border-l border-gray-200 md:pl-6 pl-0">
                                        <div>
                                            <div className="flex justify-between items-center mb-2">
                                                <p className="text-xs text-gray-400 font-bold uppercase">{t("transport.card.driver")}</p>
                                                {/* Status Badge */}
                                                {order.logisticsDetails ? (
                                                    <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                                                        <CheckCircle className="w-3 h-3" /> Assigned
                                                    </span>
                                                ) : (
                                                    <span className="bg-gray-100 text-gray-500 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                                                        Pending
                                                    </span>
                                                )}
                                            </div>

                                            {order.logisticsDetails ? (
                                                <div className="bg-white border boundary-gray-200 rounded-lg p-3 shadow-xs">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
                                                            <Truck className="w-5 h-5" />
                                                        </div>
                                                        <div className="overflow-hidden">
                                                            <p className="text-sm font-bold text-gray-900 truncate">{order.logisticsDetails.driverName}</p>
                                                            <p className="text-xs text-gray-500 font-medium truncate">{order.logisticsDetails.vehicleNumber} • {order.logisticsDetails.driverContact}</p>
                                                        </div>
                                                    </div>

                                                    {/* Delivery Status */}
                                                    <div className="mt-3 pt-2 border-t border-gray-100 flex items-center gap-2">
                                                        <div className={`w-2 h-2 rounded-full ${order.status === 'Completed' ? 'bg-green-500' : 'bg-blue-500 animate-pulse'}`}></div>
                                                        <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                                                            {order.status === 'Completed' ? 'Delivered' : t("transport.status.inTransit")}
                                                        </span>
                                                        {order.logisticsDetails.estimatedArrival && order.status !== 'Completed' && (
                                                            <span className="text-[10px] text-gray-400 ml-auto">
                                                                ETA: {new Date(order.logisticsDetails.estimatedArrival).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="bg-gray-50 rounded-lg p-4 border border-dashed border-gray-200 text-center">
                                                    <p className="text-sm text-gray-400 italic">No driver assigned yet.</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {order.status === 'Accepted' && (
                                    <div className="mt-4 flex justify-end">
                                        <button
                                            onClick={() => setSelectedOrderForDispatch({ id: order._id, location: order.deliveryAddress })}
                                            className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-green-700 transition-colors shadow-lg shadow-green-500/20 flex items-center gap-2"
                                        >
                                            <Truck className="w-4 h-4" />
                                            {t("transport.action.confirmDispatch")}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-20 flex flex-col items-center justify-center text-gray-400 bg-white rounded-xl border border-gray-100">
                        <Truck className="w-12 h-12 mb-4 opacity-50" />
                        <p className="text-lg font-medium">No transport orders found in this category</p>
                    </div>
                )}
            </div>

            {/* Dispatch Modal */}
            {selectedOrderForDispatch && (
                <DispatchModal
                    order={selectedOrderForDispatch}
                    onClose={() => setSelectedOrderForDispatch(null)}
                    onConfirm={confirmDispatch}
                />
            )}
        </div>
    );
}
