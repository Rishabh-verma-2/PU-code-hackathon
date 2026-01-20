"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const { items, removeFromCart, clearCart } = useCart();

    const calculateTotal = () => {
        return items.reduce((total, item) => {
            const price = typeof item.price === 'string'
                ? parseInt(item.price.replace(/,/g, ''))
                : Number(item.price);
            return total + (price * item.quantity);
        }, 0);
    };

    if (items.length === 0) {
        return (
            <div className="p-4 md:p-8 max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                    <ShoppingCart className="w-10 h-10 text-gray-400" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Your Cart is Empty</h1>
                    <p className="text-gray-500 mt-2">Looks like you haven't added any crops yet.</p>
                </div>
                <Link
                    href="/dashboard/buyer/listings"
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors"
                >
                    Browse Crops
                </Link>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-8 max-w-5xl mx-auto pb-24 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Link href="/dashboard/buyer" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                        <ArrowLeft className="w-6 h-6" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
                        <p className="text-sm text-gray-500">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
                    </div>
                </div>
                {items.length > 0 && (
                    <button
                        onClick={clearCart}
                        className="text-sm font-bold text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors"
                    >
                        Clear Cart
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {items.map((item) => (
                        <div key={item.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                            <div className="flex gap-4">
                                <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 border border-gray-100">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        width={96}
                                        height={96}
                                        className="w-full h-full object-cover"
                                        unoptimized
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-bold text-gray-900 truncate">{item.name}</h3>
                                    <p className="text-xs text-gray-500 mt-0.5">by {item.seller}</p>
                                    <p className="text-xs text-gray-400 mt-0.5">{item.location}</p>
                                    <div className="flex items-center justify-between mt-3">
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-lg font-bold text-blue-600">₹{item.price}</span>
                                            <span className="text-xs text-gray-500">× {item.quantity}</span>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-20">
                        <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>

                        <div className="space-y-3 mb-4 pb-4 border-b border-gray-100">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="font-bold text-gray-900">₹{calculateTotal().toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Delivery</span>
                                <span className="font-bold text-green-600">Free</span>
                            </div>
                        </div>

                        <div className="flex justify-between mb-6">
                            <span className="text-lg font-bold text-gray-900">Total</span>
                            <span className="text-2xl font-bold text-blue-600">₹{calculateTotal().toLocaleString()}</span>
                        </div>

                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-blue-200">
                            Proceed to Checkout
                        </button>

                        <Link
                            href="/dashboard/buyer/listings"
                            className="block text-center text-sm font-bold text-blue-600 hover:text-blue-700 mt-4"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
