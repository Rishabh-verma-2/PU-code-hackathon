"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Package, Truck, Phone, ArrowRight, Download, Home } from "lucide-react";
import { orderService } from "@/services/orderService";
import toast from "react-hot-toast";

interface OrderDetails {
    _id: string;
    totalAmount: number;
    deliveryDate: string;
    status: string;
    listing: {
        commodity: string;
        variety: string;
        images: string[];
    };
    seller: {
        name: string;
        mobileNumber: string;
    };
    deliveryAddress: string;
}

export default function OrderSuccessPage() {
    const params = useParams();
    const router = useRouter();
    const [order, setOrder] = useState<OrderDetails | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const response = await orderService.getOrderById(params.id as string);
                if (response.success) {
                    setOrder(response.order);
                } else {
                    toast.error("Failed to load order details");
                }
            } catch (error) {
                console.error("Error fetching order:", error);
                toast.error("Error fetching order details");
            } finally {
                setLoading(false);
            }
        };

        if (params.id) {
            fetchOrder();
        }
    }, [params.id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!order) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <p className="text-gray-500 mb-4">Order not found</p>
                <Link href="/dashboard/buyer" className="text-blue-600 hover:underline">Return to Home</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                {/* Success Card */}
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8">
                    <div className="bg-green-600 p-8 text-center">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                            <CheckCircle2 className="w-10 h-10 text-green-600" />
                        </div>
                        <h1 className="text-3xl font-bold text-white mb-2">Order Confirmed!</h1>
                        <p className="text-green-100 text-lg">Thank you for your purchase</p>
                    </div>

                    <div className="p-8">
                        <div className="text-center mb-8">
                            <p className="text-sm text-gray-500 mb-1">Order ID</p>
                            <p className="text-xl font-mono font-bold text-gray-900">#{order._id.slice(-8).toUpperCase()}</p>
                        </div>

                        {/* Key Details */}
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 text-center">
                                <Truck className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                                <p className="text-xs text-blue-600 font-bold mb-1">Expected Delivery</p>
                                <p className="text-gray-900 font-bold">
                                    {order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : "Pending"}
                                </p>
                            </div>
                            <div className="bg-purple-50 p-4 rounded-2xl border border-purple-100 text-center">
                                <Package className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                                <p className="text-xs text-purple-600 font-bold mb-1">Total Amount</p>
                                <p className="text-gray-900 font-bold">₹{order.totalAmount.toLocaleString()}</p>
                            </div>
                        </div>

                        {/* Farmer Contact */}
                        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 mb-8">
                            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Phone className="w-5 h-5 text-gray-600" />
                                Farmer Contact
                            </h3>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-bold text-gray-900">{order.seller?.name || "Farmer"}</p>
                                    <p className="text-sm text-gray-500">For dispatch updates</p>
                                </div>
                                <a href={`tel:${order.seller?.mobileNumber}`} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                                    Call Farmer
                                </a>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="space-y-3">
                            <Link href="/dashboard/buyer/orders" className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl text-center transition-colors shadow-lg shadow-blue-200">
                                Track Order
                            </Link>
                            <div className="grid grid-cols-2 gap-3">
                                <button className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 font-bold hover:bg-gray-50 transition-colors">
                                    <Download className="w-4 h-4" /> Download Invoice
                                </button>
                                <Link href="/dashboard/buyer" className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 font-bold hover:bg-gray-50 transition-colors">
                                    <Home className="w-4 h-4" /> Go Home
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <p className="text-center text-gray-500 text-sm">
                    Need help? <a href="/dashboard/buyer/support" className="text-blue-600 hover:underline">Contact Support</a>
                </p>
            </div>
        </div>
    );
}
