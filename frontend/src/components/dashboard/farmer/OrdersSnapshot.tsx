"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingBag, Loader2 } from "lucide-react";
import { farmerOrderService } from "@/services/farmerOrderService";

interface Order {
    id: string;
    buyerName: string;
    cropName: string;
    quantity: string;
    status: string;
    date: string;
    rawDate: Date;
}

export default function OrdersSnapshot() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await farmerOrderService.getIncomingOrders();
                if (response.success && Array.isArray(response.data)) {
                    const mappedOrders: Order[] = response.data.map((order: any) => ({
                        id: order._id,
                        buyerName: order.buyer?.name || "Unknown Buyer",
                        cropName: order.commodityName || order.listing?.commodity || "Crop",
                        quantity: `${order.quantity} Quintal`,
                        status: order.status,
                        date: new Date(order.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
                        rawDate: new Date(order.createdAt)
                    }));

                    // Sort by recency and take top 3
                    const recentOrders = mappedOrders
                        .sort((a, b) => b.rawDate.getTime() - a.rawDate.getTime())
                        .slice(0, 3);

                    setOrders(recentOrders);
                }
            } catch (error) {
                console.error("Failed to fetch recent orders", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (isLoading) {
        return (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex items-center justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-green-600" />
            </div>
        );
    }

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
                {orders.length > 0 ? (
                    orders.map((order) => (
                        <div key={order.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-gray-50 transition-colors">
                            <div>
                                <p className="font-bold text-gray-900 text-sm">{order.buyerName}</p>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    {order.cropName} • {order.quantity} • {order.date}
                                </p>
                            </div>
                            <div className="text-right">
                                <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${order.status === 'New' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                    order.status === 'Accepted' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' :
                                        order.status === 'In Transit' ? 'bg-purple-50 text-purple-600 border-purple-100' :
                                            order.status === 'Completed' ? 'bg-green-50 text-green-600 border-green-100' :
                                                'bg-gray-50 text-gray-600 border-gray-100'
                                    }`}>
                                    {order.status}
                                </span>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="p-8 text-center text-gray-400 text-sm">
                        No recent orders found.
                    </div>
                )}
            </div>
        </div>
    );
}
