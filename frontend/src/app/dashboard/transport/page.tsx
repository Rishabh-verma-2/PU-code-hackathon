"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

interface TransportOrder {
    id: string;
    buyerName: string;
    location: string;
    cropName: string;
    quantity: string;
    weight: number; // in quintals
    status: 'Pending' | 'Assigned' | 'In Transit' | 'Delivered';
    vehicle?: string;
    driver?: string;
    driverContact?: string;
    pickupTime?: string;
    estimatedCost?: string;
}

// Mock Data - In a real app, this would come from the backend
const MOCK_TRANSPORT_ORDERS: TransportOrder[] = [
    {
        id: "ORD-1002",
        buyerName: "Ramesh Gupta",
        location: "Nashik, Maharashtra",
        cropName: "Basmati Rice",
        quantity: "12 Quintal",
        weight: 12,
        status: 'Pending',
    },
    {
        id: "ORD-1003",
        buyerName: "Kisan Cooperative",
        location: "Mumbai, Maharashtra",
        cropName: "Red Onion",
        quantity: "85 Quintal",
        weight: 85,
        status: 'In Transit',
    },
    {
        id: "ORD-1004",
        buyerName: "Organo Foods",
        location: "Nagpur, Maharashtra",
        cropName: "Fresh Potato",
        quantity: "100 Quintal",
        weight: 100,
        status: 'Delivered',
    }
];

// Deterministic helpers for "Smart" features
const getDriverForOrder = (id: string) => {
    const drivers = [
        { name: "Rajesh Kumar", contact: "+91 98765 11111" },
        { name: "Suresh Singh", contact: "+91 98765 22222" },
        { name: "Amit Yadav", contact: "+91 98765 33333" },
        { name: "Vikram Malhotra", contact: "+91 98765 44444" }
    ];
    // Simple hash to always get same driver for same ID
    const index = id.charCodeAt(id.length - 1) % drivers.length;
    return drivers[index];
};

const getVehicleForOrder = (id: string, weight: number) => {
    if (weight > 50) return "Tata Ace Gold (Heavy)";
    if (weight > 20) return "Mahindra Bolero Pickup";
    return "Maruti Suzuki Super Carry";
};

const calculateTransportCost = (location: string, weight: number) => {
    // Mock distance based on location length for demo (deterministic)
    const mockDistance = location.length * 5 + 10;
    const baseRate = 500;
    const perKmRate = 12;
    const weightCharge = weight * 10;

    const total = baseRate + (mockDistance * perKmRate) + weightCharge;
    return `₹ ${total.toLocaleString()}`;
};

export default function TransportPage() {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState<'Pending' | 'Active'>('Pending');

    const processedOrders = MOCK_TRANSPORT_ORDERS.map(order => {
        const driver = getDriverForOrder(order.id);
        const vehicleKey = order.weight > 50 ? 'heavy' : order.weight > 20 ? 'pickup' : 'small';

        return {
            ...order,
            vehicle: t(`transport.vehicle.${vehicleKey}`),
            driver: driver.name,
            driverContact: driver.contact,
            pickupTime: "Tomorrow, 10:00 AM",
            estimatedCost: calculateTransportCost(order.location, order.weight)
        };
    });

    const displayedOrders = activeTab === 'Pending'
        ? processedOrders.filter(o => o.status === 'Pending')
        : processedOrders.filter(o => o.status === 'In Transit' || o.status === 'Delivered');

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'Pending': return t("transport.status.pending");
            case 'In Transit': return t("transport.status.inTransit");
            case 'Delivered': return t("transport.status.delivered");
            default: return status;
        }
    };

    return (
        <div className="p-4 md:p-6 pb-24 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Link href="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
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
                    {t("transport.tab.pending")}
                </button>
                <button
                    onClick={() => setActiveTab('Active')}
                    className={`pb-3 px-1 text-sm font-bold border-b-2 transition-colors ${activeTab === 'Active' ? 'border-green-600 text-green-600' : 'border-transparent text-gray-400 hover:text-gray-600'
                        }`}
                >
                    {t("transport.tab.active")}
                </button>
            </div>

            <div className="space-y-4">
                {displayedOrders.map(order => (
                    <div key={order.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                        <div className="p-5">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-bold text-gray-900 text-lg">{order.buyerName}</h3>
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border ${order.status === 'Pending' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' :
                                            order.status === 'In Transit' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                                'bg-green-50 text-green-600 border-green-100'
                                            }`}>
                                            {getStatusLabel(order.status)}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-500 flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                        {order.location}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-gray-900">{order.id}</p>
                                    <p className="text-xs text-gray-400">{t("transport.card.orderId")}</p>
                                </div>
                            </div>

                            <div className="bg-gray-50 rounded-lg p-4 grid md:grid-cols-2 gap-6">
                                {/* Order Details */}
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-xs text-gray-400 font-bold uppercase">{t("transport.card.shipmentContent")}</p>
                                        <p className="text-sm font-medium text-gray-800">{order.cropName} • {order.quantity}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 font-bold uppercase">{t("transport.card.estimatedCost")}</p>
                                        <p className="text-lg font-bold text-gray-900">{order.estimatedCost}</p>
                                        <p className="text-[10px] text-gray-500">{t("transport.card.costDesc")}</p>
                                    </div>
                                </div>

                                {/* Logistics Details */}
                                <div className="space-y-3 border-l md:border-l border-gray-200 md:pl-6 pl-0">
                                    <div>
                                        <p className="text-xs text-gray-400 font-bold uppercase">{t("transport.card.assignedVehicle")}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-lg">🚚</span>
                                            <p className="text-sm font-bold text-gray-800">{order.vehicle}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 font-bold uppercase">{t("transport.card.driver")}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                                                {order.driver?.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-800">{order.driver}</p>
                                                <p className="text-xs text-gray-500">{order.driverContact}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {order.status === 'Pending' && (
                                <div className="mt-4 flex justify-end">
                                    <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-green-700 transition-colors shadow-lg shadow-green-500/20">
                                        {t("transport.action.confirmDispatch")}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
