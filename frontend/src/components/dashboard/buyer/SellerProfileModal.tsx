"use client";
import React from "react";
import { X, MapPin, ShieldCheck, Mail, Phone, Calendar, Leaf, User } from "lucide-react";
import Image from "next/image";

interface SellerProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
    seller: any;
}

export default function SellerProfileModal({ isOpen, onClose, seller }: SellerProfileModalProps) {
    if (!isOpen || !seller) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
            <div
                className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="relative h-32 bg-gradient-to-r from-blue-600 to-blue-400">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="absolute -bottom-10 left-6">
                        <div className="w-20 h-20 rounded-full border-4 border-white bg-white shadow-md overflow-hidden relative">
                            {seller.profilePicture ? (
                                <Image
                                    src={seller.profilePicture}
                                    alt={seller.name}
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                                <div className="w-full h-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-2xl">
                                    {seller.name.charAt(0)}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Body */}
                <div className="pt-12 px-6 pb-6">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                {seller.name}
                                {seller.verified && (
                                    <ShieldCheck className="w-5 h-5 text-green-500" fill="currentColor" />
                                )}
                            </h2>
                            <p className="text-gray-500 font-medium flex items-center gap-1.5 text-sm mt-1">
                                <MapPin className="w-4 h-4" />
                                {seller.location ?
                                    [seller.location.village, seller.location.district, seller.location.state].filter(Boolean).join(", ") || 'Location not available'
                                    : 'Location hidden'}
                            </p>
                            <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                Joined {new Date(seller.createdAt || Date.now()).toLocaleDateString()}
                            </p>
                        </div>
                        {seller.verified && (
                            <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full border border-green-200 shadow-sm">
                                Verified Farmer
                            </span>
                        )}
                    </div>

                    <div className="space-y-4">
                        {/* Contact Info */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-2">
                            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Contact Details</h3>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm text-blue-600">
                                    <Phone className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Mobile Number</p>
                                    <p className="font-bold text-gray-900">{seller.mobileNumber || 'Not available'}</p>
                                </div>
                            </div>
                            {seller.email && (
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-lg shadow-sm text-blue-600">
                                        <Mail className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Email Address</p>
                                        <p className="font-bold text-gray-900">{seller.email}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Farm Info */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                                <div className="flex items-center gap-2 text-blue-600 mb-1">
                                    <Leaf className="w-4 h-4" />
                                    <span className="text-xs font-bold">Farm Type</span>
                                </div>
                                <p className="font-bold text-gray-900 text-sm">{seller.farmType || 'General'}</p>
                            </div>
                            <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                                <div className="flex items-center gap-2 text-blue-600 mb-1">
                                    <User className="w-4 h-4" />
                                    <span className="text-xs font-bold">Farm Size</span>
                                </div>
                                <p className="font-bold text-gray-900 text-sm">{seller.farmSize || 'Not specified'}</p>
                            </div>
                            {seller.farmLocation && (
                                <div className="col-span-2 bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                                    <div className="flex items-center gap-2 text-blue-600 mb-1">
                                        <MapPin className="w-4 h-4" />
                                        <span className="text-xs font-bold">Farm Location</span>
                                    </div>
                                    <p className="font-bold text-gray-900 text-sm">{seller.farmLocation}</p>
                                </div>
                            )}
                        </div>

                        {/* Crops */}
                        {seller.crops && seller.crops.length > 0 && (
                            <div>
                                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Crops Grown</h3>
                                <div className="flex flex-wrap gap-2">
                                    {seller.crops.map((crop: string, index: number) => (
                                        <span key={index} className="bg-gray-100 text-gray-700 text-xs font-bold px-2.5 py-1 rounded-md border border-gray-200">
                                            {crop}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-400">
                        Farmer ID: {seller._id}
                    </div>
                </div>
            </div>
        </div>
    );
}
