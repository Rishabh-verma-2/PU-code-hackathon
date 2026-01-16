"use client";

import { useState, useRef, useEffect } from "react";
import { X, Bell, IndianRupee, Sprout, ChevronDown, Check } from "lucide-react";
import toast from "react-hot-toast";

interface CreateAlertModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const POPULAR_CROPS = [
    "Sharbati Wheat", "Basmati Rice", "Nashik Red Onion",
    "Organic Soybean", "Mustard Seeds", "Potato (Jyoti)",
    "Yellow Maize", "Tur Dal", "Kashmiri Apple", "Cotton"
];

export default function CreateAlertModal({ isOpen, onClose }: CreateAlertModalProps) {
    if (!isOpen) return null;

    const [cropName, setCropName] = useState("");
    const [targetPrice, setTargetPrice] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // Dropdown state
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [filteredCrops, setFilteredCrops] = useState(POPULAR_CROPS);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Filter crops on input
    const handleCropChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setCropName(value);
        const filtered = POPULAR_CROPS.filter(crop =>
            crop.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredCrops(filtered);
        setIsDropdownOpen(true);
    };

    const handleSelectCrop = (crop: string) => {
        setCropName(crop);
        setIsDropdownOpen(false);
    };

    const toggleDropdown = () => {
        setFilteredCrops(POPULAR_CROPS); // Reset filter when opening full list
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!cropName.trim()) {
            toast.error("Please select or enter a crop name");
            return;
        }

        if (!targetPrice) {
            toast.error("Please enter a target price");
            return;
        }

        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            onClose();
            // In a real app, this would trigger a refresh or add to the list
            toast.success(`Alert created for ${cropName} at ₹${targetPrice}`);
        }, 1000);
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-sm rounded-[2rem] overflow-hidden shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="relative bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-white text-center pb-12">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors backdrop-blur-md"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl mb-4 border border-white/20 shadow-inner">
                        <Bell className="w-8 h-8 text-yellow-300 fill-current" />
                    </div>
                    <h2 className="text-2xl font-black mb-1">Set Price Alert</h2>
                    <p className="text-blue-100 text-sm font-medium">Get notified when prices drop</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 -mt-6 bg-white rounded-t-[2rem] relative z-10 space-y-5">

                    <div className="space-y-4">
                        <div ref={dropdownRef}>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-1">Crop Name</label>
                            <div className="relative">
                                <Sprout className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                                <input
                                    type="text"
                                    placeholder="Select or type crop name"
                                    value={cropName}
                                    onChange={handleCropChange}
                                    onFocus={() => {
                                        if (cropName) setIsDropdownOpen(true);
                                    }}
                                    className="w-full pl-12 pr-12 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-gray-900 placeholder:font-medium placeholder:text-gray-400 relative z-0"
                                    autoComplete="off"
                                />
                                <button
                                    type="button"
                                    onClick={toggleDropdown}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 hover:bg-gray-200 rounded-lg text-gray-400 transition-colors z-10"
                                >
                                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {/* Custom Dropdown */}
                                {isDropdownOpen && (
                                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 max-h-60 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
                                        {filteredCrops.length > 0 ? (
                                            <ul className="py-1">
                                                {filteredCrops.map((crop) => (
                                                    <li key={crop}>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleSelectCrop(crop)}
                                                            className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors flex items-center justify-between group"
                                                        >
                                                            <span className="font-bold text-gray-700 group-hover:text-blue-700">{crop}</span>
                                                            {cropName === crop && <Check className="w-4 h-4 text-blue-600" />}
                                                        </button>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <div className="p-4 text-center text-gray-400 text-sm font-medium">
                                                No crops found. <br />You can add "{cropName}" as a new crop.
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-1">Target Price (per Quintal)</label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-gray-400 font-bold">₹</div>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    value={targetPrice}
                                    onChange={(e) => setTargetPrice(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-gray-900 placeholder:font-medium placeholder:text-gray-400"
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-200 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        ) : (
                            <>
                                Create Alert
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
