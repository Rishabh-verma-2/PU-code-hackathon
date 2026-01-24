"use client";

import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactUs() {
    const { t } = useLanguage();

    return (
        <div className="bg-white min-h-screen">
            {/* Header */}
            <div className="bg-green-900 text-white pt-40 pb-20 px-4 text-center">
                <h1 className="text-4xl font-black mb-4">{t("contact.title")}</h1>
                <p className="text-green-100 max-w-xl mx-auto text-lg">
                    {t("contact.subtitle")}
                </p>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t("contact.infoTitle")}</h2>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center shrink-0 text-green-600">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{t("contact.headOffice")}</h3>
                                    <p className="text-gray-600 mt-1">
                                        {t("contact.address")}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center shrink-0 text-green-600">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{t("contact.emailUs")}</h3>
                                    <p className="text-gray-600 mt-1">support@smartfasal.com</p>
                                    <p className="text-gray-600">partnerships@smartfasal.com</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center shrink-0 text-green-600">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{t("contact.callUs")}</h3>
                                    <p className="text-gray-600 mt-1">+91 93137 305XX</p>
                                    <p className="text-sm text-gray-500 mt-1">{t("contact.hours")}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Mockup */}
                    <div className="bg-gray-100 h-64 rounded-2xl border border-gray-200 flex items-center justify-center text-gray-400">
                        <span className="text-sm font-medium">{t("contact.mapPlaceholder")}</span>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-green-900/5">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">{t("contact.formTitle")}</h2>
                    <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">{t("contact.firstName")}</label>
                                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" placeholder="John" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">{t("contact.lastName")}</label>
                                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" placeholder="Doe" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">{t("contact.email")}</label>
                            <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" placeholder="john@example.com" />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">{t("contact.subject")}</label>
                            <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all bg-white">
                                <option>{t("contact.subject.general")}</option>
                                <option>{t("contact.subject.support")}</option>
                                <option>{t("contact.subject.partnership")}</option>
                                <option>{t("contact.subject.issue")}</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">{t("contact.message")}</label>
                            <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" placeholder="How can we help you?"></textarea>
                        </div>

                        <button type="submit" className="w-full bg-green-600 text-white font-bold py-4 rounded-xl hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                            <Send className="w-5 h-5" />
                            {t("contact.send")}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
