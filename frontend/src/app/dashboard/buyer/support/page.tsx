"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ChevronDown, Mail, Phone, MessageCircle, ArrowLeft } from "lucide-react";

export default function HelpSupportPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const faqs = [
        {
            id: 1,
            question: "How do I place an order?",
            answer: "To place an order, browse the 'Buy Crops' section, select your desired crop, view details, and click 'Place Bid' or 'Buy Now'. Follow the instructions to complete the payment."
        },
        {
            id: 2,
            question: "What payment methods are accepted?",
            answer: "We accept credit/debit cards (Visa, RuPay), UPI, and net banking. You can manage your payment methods in the 'Settings' page."
        },
        {
            id: 3,
            question: "How can I track my order?",
            answer: "Go to the 'Orders' section in your dashboard. Select an active order to view its current status and tracking details."
        },
        {
            id: 4,
            question: "Can I cancel my bid?",
            answer: "Yes, you can cancel a bid if it hasn't been accepted by the seller yet. Go to 'Orders', find your bid, and click 'Cancel Bid'."
        },
        {
            id: 5,
            question: "How do I contact a seller?",
            answer: "You can contact a seller directly from their listing page or through the 'Sellers' tab in your dashboard if you have an active conversation."
        }
    ];

    const toggleFaq = (id: number) => {
        setOpenFaq(openFaq === id ? null : id);
    };

    return (
        <div className="p-4 md:p-8 max-w-4xl mx-auto pb-24 space-y-8">
            {/* Header */}
            <div className="flex items-center gap-3">
                <Link href="/dashboard/buyer" className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Help & Support</h1>
                    <p className="text-sm text-gray-500">Find answers to your questions or get in touch with us.</p>
                </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <Search className="w-5 h-5" />
                </div>
                <input
                    type="text"
                    placeholder="Search for help articles (e.g., 'refunds', 'account')..."
                    className="w-full bg-white border border-gray-200 rounded-xl pl-12 pr-4 py-3 text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all"
                />
            </div>

            {/* FAQs Section */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-gray-800">Frequently Asked Questions</h2>
                <div className="space-y-3">
                    {faqs.map((faq) => (
                        <div key={faq.id} className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
                            <button
                                onClick={() => toggleFaq(faq.id)}
                                className="w-full px-5 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                            >
                                <span className="font-medium text-gray-800">{faq.question}</span>
                                <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${openFaq === faq.id ? 'rotate-180' : ''}`} />
                            </button>
                            {openFaq === faq.id && (
                                <div className="px-5 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-50 pt-2 animate-in slide-in-from-top-2">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Contact Support Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Contact Options */}
                <div className="bg-blue-600 rounded-2xl p-6 text-white space-y-6">
                    <div>
                        <h3 className="text-xl font-bold">Still need help?</h3>
                        <p className="text-blue-100 text-sm mt-1">Our support team is available 24/7 to assist you.</p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                                <Phone className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <p className="text-xs text-blue-200 uppercase font-bold tracking-wider">Call Us</p>
                                <p className="font-medium">+91 1800-SMART-FASAL</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                                <Mail className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <p className="text-xs text-blue-200 uppercase font-bold tracking-wider">Email Us</p>
                                <p className="font-medium">support@smartfasal.com</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                                <MessageCircle className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <p className="text-xs text-blue-200 uppercase font-bold tracking-wider">Live Chat</p>
                                <p className="font-medium">Available 9 AM - 6 PM</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Feedback Form */}
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Send us a message</h3>
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                            <input
                                type="text"
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                                placeholder="e.g., Issue with Order #123"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                            <textarea
                                rows={4}
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm resize-none"
                                placeholder="Describe your issue..."
                            ></textarea>
                        </div>
                        <button className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-gray-800 transition-colors">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
