"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Check, Search } from "lucide-react";

interface Option {
    value: string;
    label: string;
}

interface CustomSelectProps {
    options: Option[] | string[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    label?: string;
    searchable?: boolean;
    color?: "green" | "blue";
    modal?: boolean; // New prop for popup mode
}

export default function CustomSelect({
    options,
    value,
    onChange,
    placeholder = "Select...",
    label,
    searchable = false,
    color = "green",
    modal = false
}: CustomSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Theme Configuration
    const theme = color === "blue" ? {
        borderActive: "border-blue-500",
        ringActive: "ring-blue-500/10",
        hover: "border-gray-200 hover:border-blue-300 hover:bg-blue-50/30",
        iconActive: "text-blue-500",
        optionSelected: "bg-blue-50 text-blue-700 font-bold",
        optionHover: "hover:bg-gray-50 hover:text-gray-900",
        check: "text-blue-600",
        focusBorder: "focus:border-blue-500",
        buttonText: value ? "text-gray-900" : "text-gray-400"
    } : {
        borderActive: "border-green-500",
        ringActive: "ring-green-500/10",
        hover: "border-gray-200 hover:border-green-300 hover:bg-green-50/30",
        iconActive: "text-green-500",
        optionSelected: "bg-green-50 text-green-700 font-bold",
        optionHover: "hover:bg-gray-50 hover:text-gray-900",
        check: "text-green-600",
        focusBorder: "focus:border-green-500",
        buttonText: value ? "text-gray-900" : "text-gray-400"
    };

    // Normalize options to object format
    const formattedOptions: Option[] = options.map(opt =>
        typeof opt === 'string' ? { value: opt, label: opt } : opt
    );

    const selectedOption = formattedOptions.find(opt => opt.value === value);

    // Filter options based on search
    const filteredOptions = formattedOptions.filter(opt =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            // If modal is open, we handle closing via backdrop click, not global listener on ref
            if (modal && isOpen) return;

            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [modal, isOpen]);

    // Prevent scrolling when modal is open
    useEffect(() => {
        if (modal && isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => { document.body.style.overflow = "unset"; };
    }, [modal, isOpen]);


    const renderDropdownContent = () => (
        <>
            {/* Search Input (if searchable) */}
            {searchable && (
                <div className="p-3 border-b border-gray-100 bg-gray-50/50 sticky top-0 z-10">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            className={`w-full pl-9 pr-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-medium focus:outline-none ${theme.focusBorder} transition-colors`}
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            autoFocus
                        />
                    </div>
                </div>
            )}

            {/* Options List */}
            <div className={`overflow-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent p-1 ${modal ? 'max-h-[60vh]' : 'max-h-60'}`}>
                {filteredOptions.length > 0 ? (
                    filteredOptions.map((option) => (
                        <button
                            key={option.value}
                            onClick={() => {
                                onChange(option.value);
                                setIsOpen(false);
                                setSearchTerm("");
                            }}
                            className={`w-full flex items-center justify-between px-3 py-3 text-sm rounded-lg transition-all mb-0.5
                                ${value === option.value
                                    ? theme.optionSelected
                                    : `text-gray-600 font-medium ${theme.optionHover}`
                                }
                            `}
                        >
                            <span className="truncate text-left">{option.label}</span>
                            {value === option.value && <Check className={`w-4 h-4 ${theme.check} shrink-0 ml-2`} />}
                        </button>
                    ))
                ) : (
                    <div className="p-8 text-center text-gray-400 flex flex-col items-center gap-2">
                        <Search className="w-8 h-8 opacity-20" />
                        <span className="text-xs font-medium">No results found</span>
                    </div>
                )}
            </div>
        </>
    );

    return (
        <div className="relative group" ref={dropdownRef}>
            {label && (
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">
                    {label}
                </label>
            )}

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-between p-3.5 bg-white border rounded-xl text-left transition-all duration-200 outline-none
                    ${isOpen
                        ? `${theme.borderActive} ring-4 ${theme.ringActive} shadow-lg`
                        : theme.hover
                    }
                `}
            >
                <span className={`block truncate font-bold ${selectedOption ? 'text-gray-900' : 'text-gray-400'}`}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isOpen ? `rotate-180 ${theme.iconActive}` : ''}`}
                />
            </button>

            {/* Dropdown Menu - Conditional Rendering */}
            {isOpen && (
                modal ? (
                    // Portal Modal Rendering
                    typeof document !== 'undefined' && createPortal(
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
                            {/* Backdrop */}
                            <div
                                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                                onClick={() => setIsOpen(false)}
                            />

                            {/* Modal Content */}
                            <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-5 duration-300 flex flex-col max-h-[85vh]">
                                <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-20">
                                    <span className="font-bold text-gray-800">{label || placeholder}</span>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="p-1 rounded-full hover:bg-gray-100 text-gray-400 transition-colors"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                                    </button>
                                </div>
                                {renderDropdownContent()}
                            </div>
                        </div>,
                        document.body
                    )
                ) : (
                    // Standard Dropdown Rendering
                    <div className="absolute z-50 mt-2 w-full bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top">
                        {renderDropdownContent()}
                    </div>
                )
            )}
        </div>
    );
}
