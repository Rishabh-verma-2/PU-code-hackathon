"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle, ChevronDown, ChevronUp } from "lucide-react";
import toast from "react-hot-toast";

export default function SupportPage() {
    const { t } = useLanguage();
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
    const [formData, setFormData] = useState({
        subject: "",
        message: ""
    });
    const [sending, setSending] = useState(false);

    const faqs = [
        {
            question: "How do I update my crop listings?",
            answer: "Go to 'My Listings' from the sidebar, find the crop you want to edit, and click the 'Edit' button. You can update price, quantity, and description there."
        },
        {
            question: "When will I receive payment for my order?",
            answer: "Payments are processed within 24 hours of successful delivery confirmation by the buyer. You can track status in the 'Payments' section."
        },
        {
            question: "How do I arrange transport?",
            answer: "When accepting an order, you can choose 'Platform Transport' to use our logistics partners, or 'Self Delivery' if you have your own vehicle."
        },
        {
            question: "Is there a fee for listing crops?",
            answer: "No, listing crops on SmartFasal is completely free. We only charge a small platform fee on successful transactions."
        }
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSending(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        toast.success("Support ticket created!");
        setFormData({ subject: "", message: "" });
        setSending(false);
    };

    return (
        <div className="p-4 md:p-6 pb-24 space-y-6 max-w-6xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{t("dash.nav.support") || "Help & Support"}</h1>
                    <p className="text-sm text-gray-500">We are here to help you 24/7</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column: Contact & Form */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Contact Cards */}
                    <div className="grid sm:grid-cols-3 gap-4">
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-3">
                                <Phone className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-gray-900 text-sm">Call Us</h3>
                            <p className="text-xs text-gray-500 mt-1 mb-2">Mon-Sat, 9am-6pm</p>
                            <a href="tel:1800-123-4567" className="text-blue-700 font-bold text-sm hover:underline">1800-123-4567</a>
                        </div>
                        <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-3">
                                <Mail className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-gray-900 text-sm">Email Support</h3>
                            <p className="text-xs text-gray-500 mt-1 mb-2">Response in 24hrs</p>
                            <a href="mailto:support@smartfasal.com" className="text-green-700 font-bold text-sm hover:underline">support@smartfasal.com</a>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-3">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-gray-900 text-sm">Visit Office</h3>
                            <p className="text-xs text-gray-500 mt-1 mb-2">HQ, New Delhi</p>
                            <span className="text-purple-700 font-bold text-sm">View on Map</span>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <MessageCircle className="w-5 h-5 text-gray-400" />
                            Send a Message
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Subject</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g., Payment Issue"
                                    className="w-full rounded-xl border-gray-200 focus:border-green-500 focus:ring-green-500"
                                    value={formData.subject}
                                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Message</label>
                                <textarea
                                    required
                                    rows={4}
                                    placeholder="Describe your issue in detail..."
                                    className="w-full rounded-xl border-gray-200 focus:border-green-500 focus:ring-green-500"
                                    value={formData.message}
                                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                                />
                            </div>
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={sending}
                                    className="bg-green-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-green-700 transition-colors flex items-center gap-2 disabled:opacity-50"
                                >
                                    {sending ? "Sending..." : <>Send Message <Send className="w-4 h-4" /></>}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Right Column: FAQs */}
                <div>
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-full">
                        <h2 className="text-lg font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <div key={index} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                                    <button
                                        onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                                        className="w-full flex justify-between items-start text-left gap-3 group"
                                    >
                                        <span className={`text-sm font-bold transition-colors ${openFaqIndex === index ? 'text-green-600' : 'text-gray-700 group-hover:text-gray-900'}`}>
                                            {faq.question}
                                        </span>
                                        {openFaqIndex === index ? (
                                            <ChevronUp className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                                        ) : (
                                            <ChevronDown className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                                        )}
                                    </button>
                                    {openFaqIndex === index && (
                                        <div className="mt-2 text-sm text-gray-500 leading-relaxed animate-in fade-in slide-in-from-top-1 duration-200">
                                            {faq.answer}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
