"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Package, Check, Truck, MapPin, User, Phone, ArrowRight } from "lucide-react";

export default function OrderTrackingPage({ params }: { params: Promise<{ id: string }> }) {
    // Unwrap params using React.use()
    const resolvedParams = use(params);
    const orderId = resolvedParams.id;

    // Mock Order Data
    const order = {
        id: orderId,
        crop: "Sharbati Wheat",
        seller: "Ramesh Kumar",
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=200",
        amount: "₹ 12,250",
        expectedDelivery: "Mon, 20th Jan",
        currentStep: 2, // 0-based index
    };

    const steps = [
        {
            title: "Order Placed",
            date: "15 Jan, 10:30 AM",
            description: "Your order has been placed successfully",
            completed: true,
        },
        {
            title: "Packed",
            date: "16 Jan, 09:45 AM",
            description: "Seller has packed your order",
            completed: true,
        },
        {
            title: "Shipped",
            date: "17 Jan, 02:20 PM",
            description: "Order has been shipped via SmartLogistics",
            completed: true,
        },
        {
            title: "Out for Delivery",
            date: "Expected by 20 Jan",
            description: "Your order is out for delivery",
            completed: false,
        },
        {
            title: "Delivered",
            date: "Expected by 20 Jan",
            description: "Expected delivery by Monday",
            completed: false,
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-white p-4 sticky top-0 z-10 shadow-sm flex items-center gap-3">
                <Link href="/dashboard/buyer/orders" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <ChevronLeft className="w-6 h-6 text-gray-700" />
                </Link>
                <div>
                    <h1 className="text-lg font-bold text-gray-900">Track Order</h1>
                    <p className="text-xs text-gray-500">ID: {orderId}</p>
                </div>
            </div>

            <div className="max-w-3xl mx-auto p-4 space-y-6">
                {/* Order Summary Card */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 relative">
                        <Image
                            src={order.image}
                            alt={order.crop}
                            fill
                            className="object-cover"
                            unoptimized
                        />
                    </div>
                    <div>
                        <h2 className="font-bold text-gray-900 line-clamp-1">{order.crop}</h2>
                        <p className="text-sm text-gray-500 mb-1">Seller: {order.seller}</p>
                        <p className="font-black text-gray-900">{order.amount}</p>
                    </div>
                </div>

                {/* Timeline Section */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="relative">
                        {/* Vertical Line */}
                        <div className="absolute left-[19px] top-2 bottom-4 w-0.5 bg-gray-200"></div>

                        {/* Progress Line overlay */}
                        <div
                            className="absolute left-[19px] top-2 w-0.5 bg-green-500 transition-all duration-1000"
                            style={{ height: `${(order.currentStep / (steps.length - 1)) * 100}%` }}
                        ></div>

                        <div className="space-y-8 relative">
                            {steps.map((step, index) => {
                                const isCompleted = index <= order.currentStep;
                                const isCurrent = index === order.currentStep;

                                return (
                                    <div key={index} className="flex gap-4 relative">
                                        {/* Status Dot */}
                                        <div className={`
                                            relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 flex-shrink-0 bg-white
                                            ${isCompleted ? 'border-green-500' : 'border-gray-200'}
                                        `}>
                                            {isCompleted ? (
                                                <div className="w-full h-full rounded-full bg-green-500 flex items-center justify-center">
                                                    <Check className="w-5 h-5 text-white" />
                                                </div>
                                            ) : (
                                                <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                                            )}

                                            {isCurrent && (
                                                <div className="absolute inset-0 rounded-full border-4 border-green-100 animate-pulse"></div>
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className={`flex-1 pt-1 ${isCompleted ? 'opacity-100' : 'opacity-60'}`}>
                                            <h3 className="font-bold text-gray-900 text-base">{step.title}</h3>
                                            <p className="text-sm text-gray-500 mt-0.5">{step.description}</p>
                                            <p className="text-xs font-medium text-gray-400 mt-1">{step.date}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Delivery Address */}
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-blue-600" />
                        Delivery Address
                    </h3>
                    <div className="pl-7">
                        <p className="font-bold text-gray-900">FreshMart Warehouse #4</p>
                        <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                            123, Agrotech Park, Industrial Area,<br />
                            Near Electronic City Phase 2,<br />
                            Bangalore, Karnataka - 560100
                        </p>
                        <div className="mt-3 flex items-center gap-2 text-sm text-blue-600 font-bold">
                            <Phone className="w-4 h-4" />
                            +91 98765 43210
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
