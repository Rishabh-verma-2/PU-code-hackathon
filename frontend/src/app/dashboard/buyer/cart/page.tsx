"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShoppingCart, Trash2, X, AlertTriangle, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import toast from "react-hot-toast";

export default function CartPage() {
    const { items, removeFromCart, clearCart } = useCart();
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<string | null>(null);

    const calculateTotal = () => {
        // console.log("Current items:", items);
        return items.reduce((total, item) => {
            let price = 0;
            if (typeof item.price === 'string') {
                // Remove currency symbols (₹), commas, and whitespace
                const cleanPrice = item.price.replace(/[₹,\s]/g, '');
                price = Number(cleanPrice);
                // console.log(`Parsed string price '${item.price}' to ${price}`);
            } else {
                price = Number(item.price);
            }

            if (isNaN(price)) {
                // console.warn(`Invalid price for item ${item.name}:`, item.price);
                price = 0;
            }

            return total + (price * item.quantity);
        }, 0);
    };

    const handleDeleteClick = (itemId: string) => {
        setItemToDelete(itemId);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (itemToDelete) {
            removeFromCart(itemToDelete);
            setIsDeleteModalOpen(false);
            setItemToDelete(null);
        }
    };

    const cancelDelete = () => {
        setIsDeleteModalOpen(false);
        setItemToDelete(null);
    };

    if (items.length === 0) {
        return (
            <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 text-center">
                <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6 animate-fade-in">
                    <ShoppingCart className="w-12 h-12 text-blue-500" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-3">Your Cart is Empty</h1>
                <p className="text-gray-500 max-w-sm mb-8">
                    Looks like you haven't added any crops yet. Browse our fresh listings and start filling your cart!
                </p>
                <Link
                    href="/dashboard/buyer/listings"
                    className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-blue-200 transform hover:-translate-y-0.5"
                >
                    Browse Fresh Crops
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50/50 pb-20">
            <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/dashboard/buyer/listings"
                            className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all text-gray-600 shadow-sm"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
                            <p className="text-gray-500 mt-1">{items.length} {items.length === 1 ? 'item' : 'items'} in your cart</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Cart Items List */}
                    <div className="lg:col-span-8 space-y-4">
                        {items.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white rounded-2xl p-4 md:p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
                            >
                                <div className="flex gap-4 md:gap-6">
                                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden shrink-0 border border-gray-100 relative">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                                            unoptimized
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                                        <div>
                                            <div className="flex items-start justify-between gap-2">
                                                <h3 className="text-xl font-bold text-gray-900 truncate">{item.name}</h3>
                                                <button
                                                    onClick={() => handleDeleteClick(item.id)}
                                                    className="text-gray-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors"
                                                    title="Remove item"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>
                                            <p className="text-sm text-gray-500 font-medium mt-1">Sold by {item.seller}</p>
                                            <p className="text-sm text-gray-400 mt-0.5">{item.location}</p>
                                        </div>

                                        <div className="flex items-end justify-between mt-4">
                                            <div className="bg-gray-50 rounded-lg px-3 py-1.5 border border-gray-100">
                                                <span className="text-sm text-gray-500 font-medium">Quantity: </span>
                                                <span className="text-sm font-bold text-gray-900">{item.quantity} units</span>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-2xl font-bold text-blue-600">₹{item.price}</p>
                                                <p className="text-xs text-gray-400 font-medium">per unit</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {items.length > 0 && (
                            <div className="flex justify-end pt-2">
                                <button
                                    onClick={clearCart}
                                    className="text-red-600 font-bold text-sm hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                                >
                                    <Trash2 className="w-4 h-4" />
                                    Clear Entire Cart
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-4">
                        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-lg sticky top-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-base text-gray-600">
                                    <span>Subtotal</span>
                                    <span className="font-bold text-gray-900">₹{calculateTotal().toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-base text-gray-600">
                                    <span>Platform Fee</span>
                                    <span className="font-bold text-green-600">Free</span>
                                </div>
                                <div className="flex justify-between text-base text-gray-600">
                                    <span>Delivery Charges</span>
                                    <span className="text-xs text-gray-400">(Calculated at checkout)</span>
                                </div>
                            </div>

                            <div className="border-t border-dashed border-gray-200 pt-4 mb-8">
                                <div className="flex justify-between items-end">
                                    <span className="text-lg font-bold text-gray-900">Total Amount</span>
                                    <span className="text-3xl font-bold text-blue-600">₹{calculateTotal().toLocaleString()}</span>
                                </div>
                                <p className="text-xs text-gray-400 mt-2 text-right">Including all taxes</p>
                            </div>

                            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-blue-200 shadow-lg active:scale-[0.98] flex items-center justify-center gap-2">
                                Proceed to Checkout
                                <ArrowLeft className="w-5 h-5 rotate-180" />
                            </button>

                            <div className="mt-6 flex items-center justify-center gap-2 text-gray-400">
                                <ShieldCheck className="w-5 h-5" />
                                <span className="text-sm font-medium">Secure Payment</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {isDeleteModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center shrink-0">
                                <AlertTriangle className="w-6 h-6 text-red-600" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">Remove from Cart?</h3>
                                <p className="text-sm text-gray-500">Are you sure you want to remove this item? This action cannot be undone.</p>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={cancelDelete}
                                className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-red-200"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

