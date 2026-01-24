"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Package, ArrowRight, Home } from "lucide-react";
import { useParams } from "next/navigation";
import { orderService } from "@/services/orderService";

export default function OrderConfirmationPage() {
    const params = useParams();
    const id = params?.id as string;
    const [order, setOrder] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                if (id) {
                    const response = await orderService.getOrderById(id);
                    if (response.success) {
                        setOrder(response.order);
                    }
                }
            } catch (error) {
                console.error("Failed to load order", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchOrder();
    }, [id]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-500 font-medium">Loading details...</p>
                </div>
            </div>
        );
    }

    if (!order) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Not Found</h1>
                    <p className="text-gray-500 mb-6">We couldn't find the order details.</p>
                    <Link href="/dashboard/buyer" className="text-blue-600 hover:underline font-bold">
                        Return to Dashboard
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8 flex items-center justify-center">
            <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="bg-green-600 p-8 text-center text-white">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm animate-in zoom-in duration-300">
                        <CheckCircle2 className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold mb-1">Order Placed!</h1>
                    <p className="text-green-100 text-sm">Thank you for your purchase.</p>
                </div>

                <div className="p-6">
                    <div className="flex justify-between items-center py-4 border-b border-gray-100">
                        <span className="text-gray-500 text-sm">Order ID</span>
                        <span className="font-mono font-bold text-gray-900">#{order._id.slice(-6).toUpperCase()}</span>
                    </div>

                    <div className="py-4 border-b border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                                {/* Only one item supported for Buy Now currently */}
                                {order.listing?.images && (
                                    <img src={order.listing.images[0]} alt="Crop" className="w-full h-full object-cover" />
                                )}
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">{order.commodityName}</h3>
                                <p className="text-sm text-gray-500">{order.quantity} {order.variety}</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-between items-center py-4 text-lg font-bold text-gray-900 mb-6">
                        <span>Total Paid</span>
                        <span className="text-blue-600">₹{order.totalAmount.toLocaleString()}</span>
                    </div>

                    <div className="space-y-3">
                        <Link
                            href="/dashboard/buyer/orders"
                            className="block w-full py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold rounded-xl text-center transition-colors flex items-center justify-center gap-2"
                        >
                            <Package className="w-5 h-5 text-gray-600" />
                            View Output
                        </Link>

                        <Link
                            href="/dashboard/buyer"
                            className="block w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-center transition-colors shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                        >
                            <Home className="w-5 h-5" />
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
