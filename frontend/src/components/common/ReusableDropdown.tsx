"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown, Search, Check } from "lucide-react";

interface ReusableDropdownProps {
    options: string[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
    icon?: React.ReactNode;
    searchable?: boolean;
}

export default function ReusableDropdown({
    options,
    value,
    onChange,
    placeholder = "Select...",
    className = "",
    icon,
    searchable = true
}: ReusableDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const filteredOptions = options.filter(option =>
        option.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={`relative ${className}`} ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 outline-none focus:border-blue-500 shadow-sm flex items-center justify-between gap-2 min-w-[140px]"
            >
                <div className="flex items-center gap-2 truncate">
                    {icon && <span className="text-gray-400">{icon}</span>}
                    <span className={`truncate ${!value || value === placeholder ? "text-gray-500" : "text-gray-900"}`}>
                        {value || placeholder}
                    </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>

            {isOpen && (
                <div className="absolute z-50 mt-1 w-full bg-white border border-gray-100 rounded-lg shadow-lg max-h-60 overflow-hidden flex flex-col">
                    {searchable && (
                        <div className="p-2 border-b border-gray-100 sticky top-0 bg-white">
                            <div className="relative">
                                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Search..."
                                    className="w-full bg-gray-50 border border-gray-200 rounded-md py-1.5 pl-7 pr-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    autoFocus
                                />
                            </div>
                        </div>
                    )}

                    <div className="overflow-y-auto flex-1 p-1">
                        {/* Option to clear selection/select all */}
                        <button
                            onClick={() => {
                                onChange(placeholder);
                                setIsOpen(false);
                                setSearchTerm("");
                            }}
                            className={`w-full text-left px-2 py-1.5 rounded-md text-sm mb-1 hover:bg-gray-50 transition-colors ${value === placeholder ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700'}`}
                        >
                            {placeholder}
                        </button>

                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option) => (
                                <button
                                    key={option}
                                    onClick={() => {
                                        onChange(option);
                                        setIsOpen(false);
                                        setSearchTerm("");
                                    }}
                                    className={`w-full text-left px-2 py-1.5 rounded-md text-sm flex items-center justify-between hover:bg-gray-50 transition-colors ${value === option ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700'}`}
                                >
                                    <span className="truncate">{option}</span>
                                    {value === option && <Check className="w-3.5 h-3.5" />}
                                </button>
                            ))
                        ) : (
                            <div className="px-2 py-4 text-center text-xs text-gray-400">
                                No results found
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
