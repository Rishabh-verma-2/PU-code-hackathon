"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin, CreditCard, Wallet, Building2, CheckCircle2 } from "lucide-react";

interface CheckoutItem {
    id: number;
    name: string;
    price: string;
    quantity: number;
    image: string;
    seller: string;
    location: string;
}

export default function CheckoutContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [selectedAddress, setSelectedAddress] = useState(0);
    const [selectedPayment, setSelectedPayment] = useState("upi");
    const [items, setItems] = useState<CheckoutItem[]>([]);

    useEffect(() => {
        // Get item data from URL params (for Buy Now flow)
        const itemData = searchParams.get('item');
        if (itemData) {
            try {
                const item = JSON.parse(decodeURIComponent(itemData));
                setItems([item]);
            } catch (e) {
                console.error('Failed to parse item data');
            }
        }
    }, [searchParams]);

    const addresses = [
        {
            id: 0,
            name: "Home",
            address: "123 MG Road, Bangalore, Karnataka - 560001",
            phone: "+91 98765 43210"
        },
        {
            id: 1,
            name: "Office",
            address: "456 Whitefield, Bangalore, Karnataka - 560066",
            phone: "+91 98765 43211"
        }
    ];

    const calculateTotal = () => {
        return items.reduce((total, item) => {
            const price = parseInt(item.price.replace(/,/g, ''));
            return total + (price * item.quantity);
        }, 0);
    };

    const handlePlaceOrder = () => {
        // Create order and redirect to confirmation
        const orderData = {
            orderId: `ORD${Date.now()}`,
            items: items,
            address: addresses[selectedAddress],
            paymentMethod: selectedPayment,
            total: calculateTotal(),
            date: new Date().toISOString()
        };

        router.push(`/dashboard/buyer/orders/confirmation?data=${encodeURIComponent(JSON.stringify(orderData))}`);
    };

    if (items.length === 0) {
        return (
            <div className="p-4 md:p-8 max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center">
                <p className="text-gray-500">No items to checkout</p>
                <Link href="/dashboard/buyer/listings" className="text-blue-600 hover:underline mt-4">
                    Browse Listings
                </Link>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-8 max-w-5xl mx-auto pb-24 space-y-6">
            {/* Header */}
            <div className="flex items-center gap-3">
                <Link href="/dashboard/buyer" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
                    <p className="text-sm text-gray-500">Complete your order</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Delivery Address */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-blue-600" />
                            Delivery Address
                        </h2>
                        <div className="space-y-3">
                            {addresses.map((addr) => (
                                <div
                                    key={addr.id}
                                    onClick={() => setSelectedAddress(addr.id)}
                                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedAddress === addr.id
                                            ? 'border-blue-600 bg-blue-50'
                                            : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-bold text-gray-900">{addr.name}</span>
                                                {selectedAddress === addr.id && (
                                                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-600">{addr.address}</p>
                                            <p className="text-sm text-gray-500 mt-1">{addr.phone}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <CreditCard className="w-5 h-5 text-blue-600" />
                            Payment Method
                        </h2>
                        <div className="space-y-3">
                            <div
                                onClick={() => setSelectedPayment('upi')}
                                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3 ${selectedPayment === 'upi'
                                        ? 'border-blue-600 bg-blue-50'
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <Wallet className="w-5 h-5 text-gray-600" />
                                <div className="flex-1">
                                    <p className="font-bold text-gray-900">UPI</p>
                                    <p className="text-xs text-gray-500">Pay using UPI apps</p>
                                </div>
                                {selectedPayment === 'upi' && (
                                    <CheckCircle2 className="w-5 h-5 text-blue-600" />
                                )}
                            </div>

                            <div
                                onClick={() => setSelectedPayment('card')}
                                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3 ${selectedPayment === 'card'
                                        ? 'border-blue-600 bg-blue-50'
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <CreditCard className="w-5 h-5 text-gray-600" />
                                <div className="flex-1">
                                    <p className="font-bold text-gray-900">Credit/Debit Card</p>
                                    <p className="text-xs text-gray-500">Visa, Mastercard, RuPay</p>
                                </div>
                                {selectedPayment === 'card' && (
                                    <CheckCircle2 className="w-5 h-5 text-blue-600" />
                                )}
                            </div>

                            <div
                                onClick={() => setSelectedPayment('netbanking')}
                                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3 ${selectedPayment === 'netbanking'
                                        ? 'border-blue-600 bg-blue-50'
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <Building2 className="w-5 h-5 text-gray-600" />
                                <div className="flex-1">
                                    <p className="font-bold text-gray-900">Net Banking</p>
                                    <p className="text-xs text-gray-500">All major banks</p>
                                </div>
                                {selectedPayment === 'netbanking' && (
                                    <CheckCircle2 className="w-5 h-5 text-blue-600" />
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-20">
                        <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>

                        {/* Items */}
                        <div className="space-y-3 mb-4 pb-4 border-b border-gray-100">
                            {items.map((item) => (
                                <div key={item.id} className="flex gap-3">
                                    <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-100 shrink-0">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            width={64}
                                            height={64}
                                            className="w-full h-full object-cover"
                                            unoptimized
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold text-sm text-gray-900 truncate">{item.name}</h3>
                                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                        <p className="text-sm font-bold text-blue-600 mt-1">₹{item.price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pricing */}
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

                        <button
                            onClick={handlePlaceOrder}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-blue-200"
                        >
                            Place Order
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
