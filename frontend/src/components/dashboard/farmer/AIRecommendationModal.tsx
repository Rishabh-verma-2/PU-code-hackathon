"use client";

import { useEffect, useState } from "react";
import { aiService } from "@/services/aiService";
import { X, Sparkles, Bot, AlertCircle } from "lucide-react";
import ReactMarkdown from "markdown-to-jsx"; // Assuming user doesn't have this, I'll fallback to simple text or just display raw if package missing. Actually let's use simple whitespace-pre-wrap for now to avoid dep hell unless I install it.

interface AIRecommendationModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AIRecommendationModal({ isOpen, onClose }: AIRecommendationModalProps) {
    const [loading, setLoading] = useState(false);
    const [insight, setInsight] = useState<string>("");
    const [error, setError] = useState(false);

    useEffect(() => {
        if (isOpen && !insight) {
            fetchInsight();
        }
    }, [isOpen]);

    const fetchInsight = async () => {
        setLoading(true);
        setError(false);
        try {
            const data = await aiService.getGeminiInsight();
            if (data.success) {
                setInsight(data.recommendation);
            } else {
                setError(true);
            }
        } catch (err) {
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="bg-linear-to-r from-indigo-600 to-purple-600 p-6 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-white">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
                            <Sparkles className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">AI Market Advisor</h2>
                            <p className="text-indigo-100 text-xs opacity-90">Powered by Google Gemini</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-12 space-y-4">
                            <Bot className="w-12 h-12 text-indigo-500 animate-bounce" />
                            <p className="text-gray-500 font-medium animate-pulse">Analyzing market trends & prices...</p>
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                            <AlertCircle className="w-12 h-12 text-red-400 mb-3" />
                            <h3 className="text-lg font-bold text-gray-900">Analysis Unavailable</h3>
                            <p className="text-gray-500 max-w-xs mx-auto mt-2">We couldn't generate a recommendation right now. Please try again later.</p>
                            <button
                                onClick={fetchInsight}
                                className="mt-6 px-4 py-2 bg-indigo-50 text-indigo-600 font-bold rounded-lg hover:bg-indigo-100 transition-colors"
                            >
                                Retry Analysis
                            </button>
                        </div>
                    ) : (
                        <div className="prose prose-indigo max-w-none">
                            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 mb-6">
                                <p className="text-indigo-800 text-sm font-medium flex items-start gap-2">
                                    <Bot className="w-5 h-5 shrink-0 mt-0.5" />
                                    Based on the latest data from your local Mandis and government supported prices.
                                </p>
                            </div>

                            {/* Simple markdown rendering helper */}
                            <div className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
                                {insight.split('**').map((part, i) =>
                                    i % 2 === 1 ? <strong key={i} className="text-gray-900 font-bold">{part}</strong> : part
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="bg-gray-50 p-4 border-t border-gray-100 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-shadow shadow-lg shadow-gray-200"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
