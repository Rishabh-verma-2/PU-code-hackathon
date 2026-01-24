"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin, CreditCard, Wallet, Building2, CheckCircle2, Plus, Calendar, Truck, Info, X, ChevronDown } from "lucide-react";
import { orderService } from "@/services/orderService";
import toast from "react-hot-toast";
import axios from "axios";

interface CheckoutItem {
    id: string;
    name: string;
    price: string | number;
    quantity: number | string; // The quantity user wants to buy (string allows empty input)
    maxQuantity: number; // Available stock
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
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [loadingProfile, setLoadingProfile] = useState(true);

    // New State for Delivery & Costs
    const [deliveryDate, setDeliveryDate] = useState("");
    const [isDateDropdownOpen, setIsDateDropdownOpen] = useState(false);
    const [transportOption, setTransportOption] = useState<"Platform Transport" | "Self Pickup">("Platform Transport");
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);

    // Constants
    const PLATFORM_FEE_PERCENT = 0.02; // 2%
    const TRANSPORT_RATE_PER_KM = 15; // Mock rate
    const TAX_RATE = 0.05; // 5%

    // Helper to generate available dates (Next 7 days starting from T+2)
    const getAvailableDates = () => {
        const dates = [];
        const today = new Date();
        // Start from T+2
        today.setDate(today.getDate() + 2);

        for (let i = 0; i < 7; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            dates.push({
                value: date.toISOString().split('T')[0],
                label: date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })
            });
        }
        return dates;
    };

    const availableDates = getAvailableDates();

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

                // Ensure item has maxQuantity
                // Priority: maxQuantity from URL > quantity from URL (legacy) > 0
                const maxQty = item.maxQuantity || item.quantity || 0;
                // Set initial buying quantity to 1 or maxQty if less than 1, or just default to item.quantity (which was usually the listing quantity)
                // But typically user wants to buy some amount, default to 1 quintal is safer or whatever was passed
                // For this implementation, we assume item.quantity from URL is the "Listing Quantity" i.e. Max Available.
                // We'll set the 'buy' quantity to 1 initially, or the full amount if they clicked "Buy Now" on a listing that forces full purchase? 
                // Let's assume default buy quantity is 1, max is item.quantity.

                // Mapped Item Logic:
                const mappedItem: CheckoutItem = {
                    ...item,
                    maxQuantity: maxQty, // Use the priority value calculated above
                    quantity: 1 // Default to 1 Quintal
                };

                setItems([mappedItem]);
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


    const calculateCosts = () => {
        const subtotal = items.reduce((total, item) => {
            let price = 0;
            if (typeof item.price === 'number') price = item.price;
            else if (typeof item.price === 'string') price = parseFloat(item.price.replace(/[^0-9.]/g, ''));

            // Handle quantity as string (if empty) safely
            const qty = typeof item.quantity === 'string' ? (parseFloat(item.quantity) || 0) : item.quantity;
            return total + (price * qty);
        }, 0);

        const transportCost = transportOption === "Platform Transport" ? 500 : 0; // Flat mock cost for now
        const platformFee = Math.round(subtotal * PLATFORM_FEE_PERCENT);
        const taxes = Math.round(subtotal * TAX_RATE);
        const total = subtotal + transportCost + platformFee + taxes;

        return { subtotal, transportCost, platformFee, taxes, total };
    };

    const costs = calculateCosts();

    const handleInitiateOrder = async () => {
        if (addresses.length === 0 || addresses[0].address.includes("Please update")) {
            toast.error("Please provide a valid delivery address.");
            return;
        }
        if (!deliveryDate) {
            toast.error("Please select a delivery date.");
            return;
        }

        setShowConfirmation(true);
    };

    const handleConfirmOrder = async () => {
        setIsLoading(true);
        try {
            // 1. Create Order (Pending)
            const orderPayload = {
                items: items.map(item => ({
                    ...item,
                    transportOption,
                    deliveryDate,
                    platformFee: costs.platformFee,
                    transportCost: costs.transportCost,
                    taxes: costs.taxes,
                    payableAmount: costs.total
                })),
                address: addresses[selectedAddress],
                paymentMethod: selectedPayment,
                totalAmount: costs.total
            };

            const response = await orderService.createOrder(orderPayload);

            if (response.success && response.orderId) {
                // 2. Confirm Order immediately (Simulating payment success)
                // In a real app, we'd redirect to payment gateway here
                // For now, we call the confirm endpoint directly

                // TODO: Add api service for confirmOrder if not exists or use axios directly
                // Using axios for now as it's a new endpoint
                await orderService.confirmOrder(response.orderId);

                toast.success("Payment Successful! Order Confirmed.");
                router.push(`/dashboard/buyer/orders/success/${response.orderId}`);
            }

        } catch (error: any) {
            console.error("Order Place Error:", error);
            toast.error(error.message || "Failed to place order");
            setIsLoading(false);
            setShowConfirmation(false);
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

                    {/* Delivery Date & Time */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-blue-600" />
                            Delivery Date
                        </h2>
                        <div className="relative">
                            <p className="text-sm text-gray-500 mb-2">Select a delivery slot</p>

                            <button
                                onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)}
                                className="w-full p-4 border border-gray-200 rounded-xl flex items-center justify-between hover:border-blue-500 transition-colors bg-white text-left"
                            >
                                <span className={`font-medium ${deliveryDate ? 'text-gray-900' : 'text-gray-400'}`}>
                                    {deliveryDate
                                        ? new Date(deliveryDate).toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
                                        : "Select Date"}
                                </span>
                                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isDateDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {isDateDropdownOpen && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-xl z-20 max-h-60 overflow-y-auto">
                                    {availableDates.map((date) => (
                                        <button
                                            key={date.value}
                                            onClick={() => {
                                                setDeliveryDate(date.value);
                                                setIsDateDropdownOpen(false);
                                            }}
                                            className={`w-full p-3 text-left hover:bg-blue-50 transition-colors flex items-center justify-between ${deliveryDate === date.value ? 'bg-blue-50 text-blue-600 font-bold' : 'text-gray-700'
                                                }`}
                                        >
                                            <span>{date.label}</span>
                                            {deliveryDate === date.value && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Transport Option */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Truck className="w-5 h-5 text-blue-600" />
                            Transport Option
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div
                                onClick={() => setTransportOption("Platform Transport")}
                                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${transportOption === 'Platform Transport'
                                    ? 'border-blue-600 bg-blue-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                        <Truck className="w-4 h-4" />
                                    </div>
                                    <span className="font-bold text-gray-900">Platform Transport</span>
                                </div>
                                <p className="text-xs text-gray-500">Fast & Secure delivery managed by us. Charges apply.</p>
                                {transportOption === 'Platform Transport' && <CheckCircle2 className="w-5 h-5 text-blue-600 absolute top-4 right-4" />}
                            </div>

                            <div
                                onClick={() => setTransportOption("Self Pickup")}
                                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${transportOption === 'Self Pickup'
                                    ? 'border-blue-600 bg-blue-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                        <MapPin className="w-4 h-4" />
                                    </div>
                                    <span className="font-bold text-gray-900">Self Pickup</span>
                                </div>
                                <p className="text-xs text-gray-500">Arranged by yourself. No extra transport cost.</p>
                            </div>
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <CreditCard className="w-5 h-5 text-blue-600" />
                            Payment Method
                        </h2>
                        <div className="space-y-3">
                            {['Online', 'UPI', 'Net Banking', 'Wallet', 'Card'].map((method) => (
                                <div
                                    key={method}
                                    onClick={() => setSelectedPayment(method)}
                                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3 ${selectedPayment === method
                                        ? 'border-blue-600 bg-blue-50'
                                        : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                >
                                    <Wallet className="w-5 h-5 text-gray-600" />
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-900">{method}</p>
                                        <p className="text-xs text-gray-500">Secure Payment</p>
                                    </div>
                                    {selectedPayment === method && (
                                        <CheckCircle2 className="w-5 h-5 text-blue-600" />
                                    )}
                                </div>
                            ))}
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
                                        <div className="flex items-center gap-2 mt-1">
                                            <p className="text-xs text-gray-500">Available: {item.maxQuantity} Q</p>
                                        </div>
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className="text-xs font-bold text-gray-700">Buy:</span>
                                            <input
                                                type="number"
                                                min="1"
                                                max={item.maxQuantity}
                                                value={item.quantity}
                                                onChange={(e) => {
                                                    const val = e.target.value;
                                                    // Allow clearing the input (empty string)
                                                    if (val === '') {
                                                        const newItems = [...items];
                                                        newItems[index].quantity = '' as any; // Allow empty string temporarily for typing
                                                        setItems(newItems);
                                                        return;
                                                    }

                                                    const numVal = parseInt(val);
                                                    if (!isNaN(numVal)) {
                                                        if (numVal <= item.maxQuantity) {
                                                            const newItems = [...items];
                                                            newItems[index].quantity = numVal;
                                                            setItems(newItems);
                                                        } else {
                                                            // If user tries to type more than max, clamp it or warn?
                                                            // Warn better, but don't update if invalid
                                                            toast.error(`Only ${item.maxQuantity} Quintals available`);
                                                        }
                                                    }
                                                }}
                                                onBlur={() => {
                                                    // If empty or 0 on blur, reset to 1
                                                    if (!item.quantity || item.quantity === 0) {
                                                        const newItems = [...items];
                                                        newItems[index].quantity = 1;
                                                        setItems(newItems);
                                                    }
                                                }}
                                                className="w-16 p-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 outline-none text-center"
                                            />
                                            <span className="text-xs text-gray-500">Quintal</span>
                                        </div>
                                        <p className="text-sm font-bold text-blue-600 mt-2">₹{item.price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Detailed Pricing */}
                        <div className="space-y-3 mb-4 pb-4 border-b border-gray-100">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Base Price</span>
                                <span className="font-bold text-gray-900">₹{costs.subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Platform Fee (2%)</span>
                                <span className="font-bold text-gray-900">₹{costs.platformFee}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Transport Cost</span>
                                <span className={`font-bold ${costs.transportCost > 0 ? 'text-gray-900' : 'text-green-600'}`}>
                                    {costs.transportCost > 0 ? `₹${costs.transportCost}` : 'Free'}
                                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Taxes (5%)</span>
                                <span className="font-bold text-gray-900">₹{costs.taxes}</span>
                            </div>
                        </div>

                        <div className="flex justify-between mb-6">
                            <span className="text-lg font-bold text-gray-900">Total Payable</span>
                            <span className="text-2xl font-bold text-blue-600">₹{costs.total.toLocaleString()}</span>
                        </div>

                        <div className="bg-blue-50 p-3 rounded-lg flex gap-2 mb-6">
                            <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                            <p className="text-xs text-blue-700">No hidden charges. Verified farmer pricing.</p>
                        </div>

                        <button
                            onClick={handleInitiateOrder}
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

            {/* Confirmation Modal */}
            {showConfirmation && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden scale-100 animate-in zoom-in-95 duration-200">
                        <div className="bg-gray-50 p-6 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-gray-900">Confirm Purchase</h3>
                            <button onClick={() => setShowConfirmation(false)} className="text-gray-400 hover:text-gray-600">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="p-6">
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
                                <p className="text-blue-800 text-base font-medium text-center">
                                    You are buying <span className="font-bold">{items[0]?.quantity} Quintal</span> of <span className="font-bold">{items[0]?.name}</span> from Farmer <span className="font-bold">{items[0]?.seller}</span> at <span className="font-bold">₹{items[0]?.price}/quintal</span>.
                                </p>
                            </div>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between py-2 border-b border-dashed border-gray-200">
                                    <span className="text-gray-600">Total Amount</span>
                                    <span className="font-bold text-gray-900">₹{costs.total.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-dashed border-gray-200">
                                    <span className="text-gray-600">Transport</span>
                                    <span className="font-bold text-gray-900">{transportOption}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-dashed border-gray-200">
                                    <span className="text-gray-600">Delivery Date</span>
                                    <span className="font-bold text-gray-900">{deliveryDate}</span>
                                </div>
                            </div>

                            <div className="bg-yellow-50 p-3 rounded-lg flex gap-2 mb-6">
                                <Info className="w-4 h-4 text-yellow-600 shrink-0 mt-0.5" />
                                <p className="text-xs text-yellow-700">This will reduce farmer stock and confirm your delivery slot.</p>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => setShowConfirmation(false)}
                                    className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors"
                                >
                                    Start Edit
                                </button>
                                <button
                                    onClick={handleConfirmOrder}
                                    disabled={isLoading}
                                    className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-green-200 flex justify-center items-center gap-2"
                                >
                                    {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : "Confirm & Pay"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
