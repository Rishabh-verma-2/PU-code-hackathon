"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Package, MapPin, CreditCard, Calendar, ArrowRight } from "lucide-react";

interface OrderData {
    orderId: string;
    items: Array<{
        id: number;
        name: string;
        price: string;
        quantity: number;
        image: string;
    }>;
    address: {
        name: string;
        address: string;
        phone: string;
    };
    paymentMethod: string;
    total: number;
    date: string;
}

export default function OrderConfirmationContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [orderData, setOrderData] = useState<OrderData | null>(null);

    useEffect(() => {
        const data = searchParams.get('data');
        if (data) {
            try {
                const parsed = JSON.parse(decodeURIComponent(data));
                setOrderData(parsed);
            } catch (e) {
                console.error('Failed to parse order data');
            }
        }
    }, [searchParams]);

    if (!orderData) {
        return (
            <div className="p-4 md:p-8 max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center">
                <p className="text-gray-500">Loading order details...</p>
            </div>
        );
    }

    const paymentMethodLabels: Record<string, string> = {
        upi: "UPI",
        card: "Credit/Debit Card",
        netbanking: "Net Banking"
    };

    return (
        <div className="p-4 md:p-8 max-w-4xl mx-auto pb-24">
            {/* Success Header */}
            <div className="text-center mb-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
                <p className="text-gray-600">Thank you for your purchase. Your order has been confirmed.</p>
                <div className="mt-4 inline-block bg-blue-50 px-4 py-2 rounded-lg">
                    <p className="text-sm text-gray-600">Order ID</p>
                    <p className="text-lg font-bold text-blue-600">{orderData.orderId}</p>
                </div>
            </div>

            {/* Order Details */}
            <div className="space-y-6">
                {/* Items */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Package className="w-5 h-5 text-blue-600" />
                        Order Items
                    </h2>
                    <div className="space-y-4">
                        {orderData.items.map((item) => (
                            <div key={item.id} className="flex gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                                <div className="w-20 h-20 rounded-xl overflow-hidden border border-gray-100 shrink-0">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        width={80}
                                        height={80}
                                        className="w-full h-full object-cover"
                                        unoptimized
                                    />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                                    <p className="text-sm text-gray-500 mt-1">Quantity: {item.quantity}</p>
                                    <p className="text-lg font-bold text-blue-600 mt-2">₹{item.price}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Delivery & Payment Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Delivery Address */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-blue-600" />
                            Delivery Address
                        </h2>
                        <div className="space-y-1">
                            <p className="font-bold text-gray-900">{orderData.address.name}</p>
                            <p className="text-sm text-gray-600">{orderData.address.address}</p>
                            <p className="text-sm text-gray-500">{orderData.address.phone}</p>
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <CreditCard className="w-5 h-5 text-blue-600" />
                            Payment Method
                        </h2>
                        <p className="font-bold text-gray-900">{paymentMethodLabels[orderData.paymentMethod]}</p>
                        <p className="text-sm text-green-600 mt-2">✓ Payment Successful</p>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
                    <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Subtotal</span>
                            <span className="font-bold text-gray-900">₹{orderData.total.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Delivery Charges</span>
                            <span className="font-bold text-green-600">Free</span>
                        </div>
                        <div className="flex justify-between text-sm pt-3 border-t border-gray-100">
                            <span className="text-lg font-bold text-gray-900">Total Paid</span>
                            <span className="text-2xl font-bold text-blue-600">₹{orderData.total.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                {/* Expected Delivery */}
                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                    <div className="flex items-start gap-3">
                        <Calendar className="w-6 h-6 text-blue-600 mt-1" />
                        <div>
                            <h3 className="font-bold text-gray-900 mb-1">Expected Delivery</h3>
                            <p className="text-sm text-gray-600">Your order will be delivered within 3-5 business days</p>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                        href="/dashboard/buyer/orders"
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-colors text-center flex items-center justify-center gap-2"
                    >
                        View All Orders
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link
                        href="/dashboard/buyer/listings"
                        className="flex-1 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-900 font-bold py-3.5 rounded-xl transition-colors text-center"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </div>
    );
}
