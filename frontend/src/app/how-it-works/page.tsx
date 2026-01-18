
import { UserPlus, Sprout, Handshake, IndianRupee, Truck, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function HowItWorks() {
    const steps = [
        {
            icon: <UserPlus className="w-8 h-8 text-green-600" />,
            title: "1. Create Account",
            description: "Sign up as a Farmer or Buyer. Verify your identity securely with OTP and start your journey."
        },
        {
            icon: <Sprout className="w-8 h-8 text-green-600" />,
            title: "2. List or Browse Crops",
            description: "Farmers list their harvest with photos & prices. Buyers browse listings filtered by location & quality."
        },
        {
            icon: <Handshake className="w-8 h-8 text-green-600" />,
            title: "3. Negotiate & Deal",
            description: "Connect directly. Use our secure chat and automated negotiation tools to agree on a fair price."
        },
        {
            icon: <ShieldCheck className="w-8 h-8 text-green-600" />,
            title: "4. Secure Payment",
            description: "Payments are held in Escrow until the deal is verified. Total safety for both parties."
        },
        {
            icon: <Truck className="w-8 h-8 text-green-600" />,
            title: "5. Logistics & Delivery",
            description: "Book transport directly through our platform. Track your shipment in real-time until delivery."
        },
        {
            icon: <IndianRupee className="w-8 h-8 text-green-600" />,
            title: "6. Get Paid",
            description: "Funds are released correctly to the farmer's wallet instantly after successful delivery verification."
        }
    ];

    return (
        <div className="bg-white min-h-screen pt-36 pb-24 px-4 md:px-6">
            <div className="max-w-4xl mx-auto space-y-12 text-center">
                {/* Header */}
                <div className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-black text-green-900">How SmartFasal Works</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        We bridge the gap between farmers and buyers, ensuring fair prices, transparency, and seamless execution.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid md:grid-cols-2 gap-8 text-left mt-12">
                    {steps.map((step, index) => (
                        <div key={index} className="bg-green-50/50 p-6 rounded-2xl border border-green-100 hover:shadow-lg transition-all hover:bg-green-50">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                                {step.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{step.description}</p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="bg-green-900 text-white p-12 rounded-3xl mt-16 shadow-xl relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
                        <p className="text-green-100 mb-8 max-w-xl mx-auto">
                            Join thousands of Indian farmers and buyers revolutionizing agriculture trading today.
                        </p>
                        <Link href="/signup" className="inline-block bg-white text-green-900 px-8 py-3.5 rounded-full font-bold hover:bg-green-50 transition-colors shadow-lg">
                            Join SmartFasal Now
                        </Link>
                    </div>
                    {/* Decorative */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-800/50 rounded-full blur-3xl -ml-16 -mb-16"></div>
                </div>
            </div>
        </div>
    );
}
