"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin, CreditCard, Wallet, Building2, CheckCircle2, Plus } from "lucide-react"; // Added Plus icon
import { orderService } from "@/services/orderService";
import toast from "react-hot-toast";
import axios from "axios"; // Import axios for fetching profile

interface CheckoutItem {
    id: string;
    name: string;
    price: string | number;
    quantity: number;
    image: string;
    seller: string;
    location: string;
}

interface Address {
    id: number;
    name: string;
    address: string;
    phone: string;
    tag: string;
}

export default function CheckoutPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [selectedAddress, setSelectedAddress] = useState(0);
    const [selectedPayment, setSelectedPayment] = useState("Online");
    const [items, setItems] = useState<CheckoutItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [addresses, setAddresses] = useState<Address[]>([]); // Dynamic addresses
    const [loadingProfile, setLoadingProfile] = useState(true);

    useEffect(() => {
        // 1. Get Item Data
        const itemData = searchParams.get('item');
        if (itemData) {
            try {
                const item = JSON.parse(decodeURIComponent(itemData));

                // Validate item data
                if (!item.name || item.name.includes("undefined") || (item.price === undefined && item.pricePerUnit === undefined)) {
                    toast.error("Invalid item data. Please go back to listing and try again.", {
                        duration: 5000,
                        icon: '⚠️'
                    });
                }

                setItems([item]);
            } catch (e) {
                console.error('Failed to parse item data');
            }
        }

        // 2. Fetch Buyer Profile for Real Address
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("token");
                const userStr = localStorage.getItem("user");
                const user = userStr ? JSON.parse(userStr) : null;

                if (!token) return;

                const API_URL = "http://127.0.0.1:5001/api";
                // We'll use the get profile endpoint or just construct from local storage if simplified
                // But better to fetch fresh data if possible. Since we don't have a direct 'getProfile' in services yet easily accessible here without auth context setup, 
                // we'll try to use the stored user object first, and if we need more, we'd add a service.
                // For now, let's construct from the "user" object in localStorage which usually has basic details.

                if (user) {
                    const locationStr = user.location ?
                        `${user.location.village ? user.location.village + ', ' : ''}${user.location.taluka ? user.location.taluka + ', ' : ''}${user.location.district || ''}, ${user.location.state || ''}`
                        : "Location not updated";

                    const defaultAddress: Address = {
                        id: 0,
                        name: user.name,
                        address: locationStr.replace(/^, |, $/g, '') || "Please update your profile location",
                        phone: user.mobileNumber || "",
                        tag: "Home"
                    };

                    setAddresses([defaultAddress]);
                }
            } catch (error) {
                console.error("Failed to load profile", error);
            } finally {
                setLoadingProfile(false);
            }
        };

        fetchProfile();

    }, [searchParams]);


    const calculateTotal = () => {
        return items.reduce((total, item) => {
            let price = 0;
            if (typeof item.price === 'number') {
                price = item.price;
            } else if (typeof item.price === 'string') {
                // Remove everything except digits and dots (handles ₹, commas, etc)
                const cleanPrice = item.price.replace(/[^0-9.]/g, '');
                price = parseFloat(cleanPrice);
            }

            if (isNaN(price)) price = 0;

            return total + (price * item.quantity);
        }, 0);
    };

    const handlePlaceOrder = async () => {
        if (addresses.length === 0 || addresses[0].address.includes("Please update")) {
            toast.error("Please provide a valid delivery address.");
            return;
        }

        setIsLoading(true);
        try {
            const orderPayload = {
                items: items,
                address: addresses[selectedAddress], // Send full object or string
                paymentMethod: selectedPayment,
                totalAmount: calculateTotal()
            };

            const response = await orderService.createOrder(orderPayload);

            if (response.success) {
                toast.success("Order placed successfully!");
                router.push(`/dashboard/buyer/orders/confirmation/${response.orderId}`);
            }

        } catch (error: any) {
            console.error("Order Place Error:", error);
            toast.error(error.message || "Failed to place order");
        } finally {
            setIsLoading(false);
        }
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
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-blue-600" />
                                Delivery Address
                            </h2>
                            <Link href="/dashboard/buyer/settings" className="text-sm text-blue-600 font-bold hover:underline">
                                Edit / Add New
                            </Link>
                        </div>

                        <div className="space-y-3">
                            {loadingProfile ? (
                                <div className="p-4 rounded-xl border border-gray-100 bg-gray-50 animate-pulse h-24"></div>
                            ) : addresses.length > 0 ? (
                                addresses.map((addr, index) => (
                                    <div
                                        key={index}
                                        onClick={() => setSelectedAddress(index)}
                                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedAddress === index
                                            ? 'border-blue-600 bg-blue-50'
                                            : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="font-bold text-gray-900">{addr.tag || "Address"}</span>
                                                    {selectedAddress === index && (
                                                        <CheckCircle2 className="w-4 h-4 text-blue-600" />
                                                    )}
                                                </div>
                                                <p className="font-medium text-gray-900">{addr.name}</p>
                                                <p className="text-sm text-gray-600 mt-0.5">{addr.address}</p>
                                                <p className="text-sm text-gray-500 mt-1">{addr.phone}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-6 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                                    <p className="text-gray-500 mb-2">No address found</p>
                                    <Link href="/dashboard/buyer/settings" className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm inline-flex items-center gap-2">
                                        <Plus className="w-4 h-4" /> Add Address
                                    </Link>
                                </div>
                            )}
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
                                onClick={() => setSelectedPayment('Online')}
                                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3 ${selectedPayment === 'Online'
                                    ? 'border-blue-600 bg-blue-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <Wallet className="w-5 h-5 text-gray-600" />
                                <div className="flex-1">
                                    <p className="font-bold text-gray-900">Online Payment</p>
                                    <p className="text-xs text-gray-500">UPI, Cards, Net Banking</p>
                                </div>
                                {selectedPayment === 'Online' && (
                                    <CheckCircle2 className="w-5 h-5 text-blue-600" />
                                )}
                            </div>

                            <div
                                onClick={() => setSelectedPayment('COD')}
                                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3 ${selectedPayment === 'COD'
                                    ? 'border-blue-600 bg-blue-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <Building2 className="w-5 h-5 text-gray-600" />
                                <div className="flex-1">
                                    <p className="font-bold text-gray-900">Cash on Delivery</p>
                                    <p className="text-xs text-gray-500">Pay when you receive</p>
                                </div>
                                {selectedPayment === 'COD' && (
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
                            {items.map((item, index) => (
                                <div key={item.id || index} className="flex gap-3">
                                    <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-100 shrink-0">
                                        <Image
                                            src={item.image || '/placeholder-crop.jpg'}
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
                            disabled={isLoading}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-blue-200 flex justify-center items-center gap-2"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                "Place Order"
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
