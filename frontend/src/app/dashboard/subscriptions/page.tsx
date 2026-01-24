"use client";

import { Check, Crown, Zap, Shield, Loader2, X, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { subscriptionService } from "@/services/subscriptionService";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function SubscriptionsPage() {
    const router = useRouter();
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
    const [currentSubscription, setCurrentSubscription] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [checkoutPlan, setCheckoutPlan] = useState<any>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        fetchSubscription();
    }, []);

    const fetchSubscription = async () => {
        try {
            const data = await subscriptionService.getMySubscription();
            if (data.success && data.subscription) {
                setCurrentSubscription(data.subscription);
            }
        } catch (error) {
            console.error("Failed to fetch subscription");
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubscribe = async () => {
        if (!checkoutPlan) return;

        setIsProcessing(true);
        try {
            // Simulate payment delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            const response = await subscriptionService.createSubscription(
                checkoutPlan.name,
                billingCycle,
                checkoutPlan.price
            );

            if (response.success) {
                toast.success(`Welcome to ${checkoutPlan.name} Plan! 🚀`);
                fetchSubscription(); // Refresh state
                setCheckoutPlan(null); // Close modal
                router.refresh();
            }
        } catch (error: any) {
            toast.error(error.message || "Subscription failed");
        } finally {
            setIsProcessing(false);
        }
    };

    const plans = [
        {
            name: "Saathi",
            price: 0,
            description: "Essential features for small farmers",
            features: [
                "List up to 5 crops",
                "Basic market price analytics",
                "Direct buyer connection",
                "Community support"
            ],
            icon: SproutIcon,
            color: "green",
            popular: false
        },
        {
            name: "Sahayak",
            price: billingCycle === 'monthly' ? 399 : 3990,
            description: "Advanced tools for growing businesses",
            features: [
                "Unlimited crop listings",
                "AI Price Predictions",
                "Priority buyer visibility",
                "Advanced weather alerts",
                "24/7 Support"
            ],
            icon: Crown,
            color: "blue",
            popular: true
        },
        {
            name: "Unnati",
            price: billingCycle === 'monthly' ? 699 : 6990,
            description: "Complete solution for FPOs & large farms",
            features: [
                "Everything in Sahayak",
                "Dedicated Account Manager",
                "Logistics support",
                "Bulk export deals",
                "API Access"
            ],
            icon: Shield,
            color: "purple",
            popular: false
        }
    ];

    const isCurrentPlan = (planName: string) => {
        if (!currentSubscription && planName === "Saathi") return true; // Default free
        return currentSubscription?.plan === planName && currentSubscription?.status === 'active';
    };

    if (isLoading) {
        return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-green-600" /></div>;
    }

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-8 pb-24">
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-black text-gray-900">Choose Your Growth Plan</h1>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    Unlock advanced features to maximize your harvest profits and connect with premium buyers.
                </p>

                {/* Billing Toggle */}
                <div className="flex items-center justify-center gap-4 mt-8">
                    <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'}`}>Monthly</span>
                    <button
                        onClick={() => setBillingCycle(prev => prev === 'monthly' ? 'yearly' : 'monthly')}
                        className={`w-14 h-7 rounded-full p-1 transition-colors duration-300 focus:outline-none ${billingCycle === 'monthly' ? 'bg-gray-200' : 'bg-green-600'}`}
                    >
                        <div className={`w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${billingCycle === 'monthly' ? 'translate-x-0' : 'translate-x-7'}`} />
                    </button>
                    <span className={`text-sm font-medium ${billingCycle === 'yearly' ? 'text-gray-900' : 'text-gray-500'}`}>
                        Yearly <span className="text-green-600 text-xs font-bold bg-green-50 px-2 py-0.5 rounded-full ml-1">-15%</span>
                    </span>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 pt-8">
                {plans.map((plan) => {
                    const isCurrent = isCurrentPlan(plan.name);
                    return (
                        <div
                            key={plan.name}
                            className={`relative bg-white rounded-2xl p-8 border-2 transition-all duration-300 flex flex-col ${plan.popular
                                ? 'border-green-500 shadow-xl scale-105 z-10'
                                : 'border-gray-100 hover:border-green-200 hover:shadow-lg'
                                } ${isCurrent ? 'ring-2 ring-green-500 ring-offset-2' : ''}`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg flex items-center gap-1">
                                    <Zap className="w-4 h-4 fill-current" /> Most Popular
                                </div>
                            )}

                            <div className="space-y-6 flex-1">
                                <div className="space-y-2">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${plan.color === 'green' ? 'bg-green-100 text-green-600' :
                                        plan.color === 'blue' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
                                        }`}>
                                        <plan.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                                    <p className="text-sm text-gray-500">{plan.description}</p>
                                </div>

                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-black text-gray-900">
                                        ₹{plan.price}
                                    </span>
                                    <span className="text-gray-500">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                                </div>

                                <ul className="space-y-4">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                                            <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-8">
                                <button
                                    onClick={() => !isCurrent && setCheckoutPlan(plan)}
                                    className={`w-full py-3 rounded-xl font-bold transition-all duration-200 ${isCurrent
                                        ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                                        : plan.popular
                                            ? 'bg-green-600 text-white hover:bg-green-700 shadow-lg hover:shadow-xl hover:-translate-y-0.5'
                                            : 'bg-white border-2 border-green-600 text-green-600 hover:bg-green-50'
                                        }`}
                                    disabled={isCurrent}
                                >
                                    {isCurrent ? "Current Plan" : "Upgrade Now"}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="pt-12 text-center">
                <p className="text-gray-400 text-sm">
                    Secure payments powered by Stripe & Razorpay. <br />
                    Cancel anytime based on your plan terms.
                </p>
            </div>

            {/* Checkout Modal */}
            {checkoutPlan && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                            <h2 className="text-xl font-bold text-gray-900">Confirm Subscription</h2>
                            <button onClick={() => setCheckoutPlan(null)} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 space-y-6">
                            <div className="flex items-center gap-4 bg-green-50 p-4 rounded-xl border border-green-100">
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 flex-shrink-0">
                                    <Crown className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-green-900">{checkoutPlan.name} Plan</h3>
                                    <p className="text-sm text-green-700">Billing {billingCycle}</p>
                                </div>
                                <div className="ml-auto text-right">
                                    <p className="text-lg font-black text-green-700">₹{checkoutPlan.price}</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Subtotal</span>
                                    <span>₹{checkoutPlan.price}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Tax (18% GST)</span>
                                    <span>₹{Math.round(checkoutPlan.price * 0.18)}</span>
                                </div>
                                <div className="flex justify-between text-base font-bold text-gray-900 border-t border-gray-100 pt-3">
                                    <span>Total Payable</span>
                                    <span>₹{Math.round(checkoutPlan.price * 1.18)}</span>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-3 bg-blue-50 text-blue-700 text-xs rounded-lg">
                                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                                <p>By confirming, you agree to our Terms of Service. Your subscription will renew automatically unless cancelled.</p>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
                            <button
                                onClick={() => setCheckoutPlan(null)}
                                className="flex-1 px-4 py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-200 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSubscribe}
                                disabled={isProcessing}
                                className="flex-[2] bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-bold py-3 hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-70 disabled:hover:scale-100 flex items-center justify-center gap-2"
                            >
                                {isProcessing ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        Pay ₹{Math.round(checkoutPlan.price * 1.18)}
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function SproutIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M7 20h10" />
            <path d="M10 20c5.5-2.5.8-6.4 3-10" />
            <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.2.4-4.8-.3-1.1-.6-2.3-1.9-3.3-2.4 6-1.5 8.3-4 5.8-1" />
            <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-3.3-1.1 0-2.3.2-3.4.6-1.2.7-2.6 1.7-1.5-.9" />
        </svg>
    )
}
