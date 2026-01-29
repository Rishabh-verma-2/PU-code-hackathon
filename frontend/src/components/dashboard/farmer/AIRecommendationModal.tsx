'use client';

import { useState, useEffect, useRef } from 'react';
import { X, TrendingUp, ChevronDown, Search, Calendar, ChevronLeft, ChevronRight, Brain, Sparkles } from 'lucide-react';

interface AIRecommendationModalProps {
    isOpen: boolean;
    onClose: () => void;
}

// --- POPUP COMPONENTS ---

// 1. General Selection Popup (Replaces Dropdowns)
interface SelectionPopupProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    options: string[];
    onSelect: (value: string) => void;
    loading?: boolean;
}

function SelectionPopup({ isOpen, onClose, title, options, onSelect, loading }: SelectionPopupProps) {
    const [searchTerm, setSearchTerm] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-focus search on open
    useEffect(() => {
        if (isOpen) {
            setSearchTerm("");
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const filteredOptions = options.filter(opt =>
        opt.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="font-bold text-gray-800 text-lg">Select {title}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                {/* Search */}
                <div className="p-4 border-b border-gray-100 bg-gray-50">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                        <input
                            ref={inputRef}
                            type="text"
                            className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                            placeholder={`Search ${title}...`}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* List */}
                <div className="overflow-y-auto custom-scrollbar p-2 grow">
                    {loading ? (
                        <div className="p-8 text-center text-gray-400 text-sm">Loading options...</div>
                    ) : filteredOptions.length > 0 ? (
                        <div className="grid grid-cols-1 gap-1">
                            {filteredOptions.map((opt) => (
                                <button
                                    key={opt}
                                    onClick={() => { onSelect(opt); onClose(); }}
                                    className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors"
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="p-8 text-center text-gray-400 text-sm">No results found</div>
                    )}
                </div>
            </div>
        </div>
    );
}

// 2. Custom Date Picker Popup
interface DatePopupProps {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (date: string) => void;
    currentDate: string;
}

function DateSelectionPopup({ isOpen, onClose, onSelect, currentDate }: DatePopupProps) {
    const today = new Date();
    // Initialize with current selection or today
    const [viewDate, setViewDate] = useState(() => currentDate ? new Date(currentDate) : new Date());

    if (!isOpen) return null;

    const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
    const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay();

    const changeMonth = (delta: number) => {
        const newDate = new Date(viewDate);
        newDate.setMonth(newDate.getMonth() + delta);
        setViewDate(newDate);
    };

    const handleDayClick = (day: number) => {
        // Format YYYY-MM-DD
        const selected = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
        // Adjust for timezone offset to prevent day shift
        const offset = selected.getTimezoneOffset();
        const adjusted = new Date(selected.getTime() - (offset * 60 * 1000));
        onSelect(adjusted.toISOString().split('T')[0]);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-green-50">
                    <h3 className="font-bold text-green-900 text-lg">Select Date</h3>
                    <button onClick={onClose} className="p-2 hover:bg-white/50 rounded-full transition-colors">
                        <X className="w-5 h-5 text-green-900" />
                    </button>
                </div>

                <div className="p-5">
                    {/* Month Nav */}
                    <div className="flex items-center justify-between mb-4">
                        <button onClick={() => changeMonth(-1)} className="p-1 hover:bg-gray-100 rounded-full"><ChevronLeft className="w-5 h-5 text-gray-600" /></button>
                        <span className="font-bold text-gray-800 text-base">
                            {viewDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                        </span>
                        <button onClick={() => changeMonth(1)} className="p-1 hover:bg-gray-100 rounded-full"><ChevronRight className="w-5 h-5 text-gray-600" /></button>
                    </div>

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7 gap-1 text-center mb-2">
                        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                            <div key={d} className="text-xs font-bold text-gray-400 uppercase py-1">{d}</div>
                        ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1">
                        {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
                        {Array.from({ length: daysInMonth }).map((_, i) => {
                            const day = i + 1;
                            const isSelected = currentDate && new Date(currentDate).getDate() === day && new Date(currentDate).getMonth() === viewDate.getMonth();
                            const isToday = today.getDate() === day && today.getMonth() === viewDate.getMonth() && today.getFullYear() === viewDate.getFullYear();

                            return (
                                <button
                                    key={day}
                                    onClick={() => handleDayClick(day)}
                                    className={`
                                        h-9 w-9 rounded-full text-sm font-medium flex items-center justify-center transition-all
                                        ${isSelected ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'hover:bg-green-50 text-gray-700'}
                                        ${isToday && !isSelected ? 'border border-green-500 text-green-600' : ''}
                                    `}
                                >
                                    {day}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}


// --- MAIN COMPONENT ---

export default function AIRecommendationModal({ isOpen, onClose }: AIRecommendationModalProps) {
    // Selection State
    const [commodity, setCommodity] = useState('');
    const [state, setState] = useState('');
    const [district, setDistrict] = useState('');
    const [date, setDate] = useState('');

    // UI State for Popups
    const [activePopup, setActivePopup] = useState<'none' | 'commodity' | 'state' | 'district' | 'date'>('none');

    // Prediction Result State
    const [calcResult, setCalcResult] = useState<any>(null);
    const [calcLoading, setCalcLoading] = useState(false);

    // Dropdown Options State
    const [stateOptions, setStateOptions] = useState<string[]>([]);
    const [districtOptions, setDistrictOptions] = useState<string[]>([]);
    const [commodityOptions, setCommodityOptions] = useState<string[]>([]);
    const [loadingOptions, setLoadingOptions] = useState(false);

    // Initial Load
    useEffect(() => {
        if (isOpen) {
            fetchInitialOptions();
            // Default Date to tomorrow
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            setDate(tomorrow.toISOString().split('T')[0]);
        }
    }, [isOpen]);

    const fetchInitialOptions = async () => {
        setLoadingOptions(true);
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/mandi/filters`);
            const data = await response.json();
            if (data.success && data.filters) {
                setStateOptions(data.filters.states.filter((s: string) => s !== 'All'));
                setDistrictOptions(data.filters.districts.filter((d: string) => d !== 'All'));
                setCommodityOptions(data.filters.commodities.filter((c: string) => c !== 'All'));
            }
        } catch (error) {
            console.error("Failed to load options", error);
        } finally {
            setLoadingOptions(false);
        }
    };

    const handleStateChange = async (newState: string) => {
        setState(newState);
        setDistrict('');

        try {
            const url = newState
                ? `${process.env.NEXT_PUBLIC_API_URL}/mandi/filters?state=${encodeURIComponent(newState)}`
                : `${process.env.NEXT_PUBLIC_API_URL}/mandi/filters`;

            const response = await fetch(url);
            const data = await response.json();
            if (data.success && data.filters) {
                setDistrictOptions(data.filters.districts.filter((d: string) => d !== 'All'));
                setCommodityOptions(data.filters.commodities.filter((c: string) => c !== 'All'));
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleDistrictChange = async (newDistrict: string) => {
        setDistrict(newDistrict);

        try {
            const url = newDistrict
                ? `${process.env.NEXT_PUBLIC_API_URL}/mandi/filters?district=${encodeURIComponent(newDistrict)}`
                : `${process.env.NEXT_PUBLIC_API_URL}/mandi/filters`;

            const response = await fetch(url);
            const data = await response.json();
            if (data.success && data.filters) {
                setCommodityOptions(data.filters.commodities.filter((c: string) => c !== 'All'));
                const validStates = data.filters.states.filter((s: string) => s !== 'All');
                if (validStates.length === 1) {
                    setState(validStates[0]);
                }
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleCalculatePrediction = async () => {
        if (!date || !commodity || !state || !district) return;
        setCalcLoading(true);
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/predictions/calculate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ commodity, state, district, date })
            });
            const data = await response.json();
            setCalcResult(data);
        } catch (error) {
            console.error(error);
        } finally {
            setCalcLoading(false);
        }
    };

    if (!isOpen) return null;

    // Helper to render trigger input
    const renderTrigger = (label: string, value: string, placeholder: string, popupType: typeof activePopup, disabled: boolean = false) => (
        <div className="relative">
            <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-1 block">{label}</label>
            <button
                onClick={() => !disabled && setActivePopup(popupType)}
                className={`w-full p-2.5 bg-white rounded-lg border border-gray-200 text-sm font-bold flex items-center justify-between transition-all text-left ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-green-500 hover:ring-2 hover:ring-green-100 text-gray-900'}`}
            >
                <span className={value ? "text-gray-900" : "text-gray-400"}>
                    {value || placeholder}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
        </div>
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col">
                {/* Header */}
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3 text-white">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">AI Price Predictor</h2>
                            <p className="text-green-100 text-xs opacity-90">Powered by Real Mandi Data</p>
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
                <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar grow">
                    <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 relative">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm">
                            Select details to get an instant forecast
                        </h3>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                            {renderTrigger("Crop", commodity, "Select Crop", "commodity", commodityOptions.length === 0)}
                            {renderTrigger("State", state, "Select State", "state")}
                            {renderTrigger("District", district, "Select District", "district", !state && districtOptions.length === 0)}

                            {/* Date Trigger */}
                            <div className="relative">
                                <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-1 block">Date</label>
                                <button
                                    onClick={() => setActivePopup('date')}
                                    className="w-full p-2.5 bg-white rounded-lg border border-gray-200 text-sm font-bold flex items-center justify-between transition-all text-left hover:border-green-500 hover:ring-2 hover:ring-green-100 text-gray-900"
                                >
                                    <span className={date ? "text-gray-900" : "text-gray-400"}>
                                        {date || "Select Date"}
                                    </span>
                                    <Calendar className="w-4 h-4 text-gray-400" />
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={handleCalculatePrediction}
                            disabled={calcLoading || !date || !commodity || !state}
                            className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg shadow-green-200 transition-all disabled:opacity-50 text-sm mt-2"
                        >
                            {calcLoading ? "Calculating Forecast..." : "Predict Price"}
                        </button>

                        {calcResult && (
                            <div className="mt-6 p-5 bg-white rounded-xl border border-green-200 shadow-sm flex items-center justify-between animate-in fade-in">
                                <div>
                                    <p className="text-xs text-gray-500 font-bold uppercase">Expected Price on {calcResult.date}</p>
                                    <p className="text-green-700 text-xs mt-0.5 font-medium">{calcResult.location}</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-3xl font-extrabold text-green-700">₹{Math.round(calcResult.predicted_price)}</span>
                                    <span className="text-xs font-bold text-gray-400 block">/ quintal</span>
                                </div>
                            </div>
                        )}

                        {/* AI Loading Overlay */}
                        {calcLoading && (
                            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm rounded-2xl animate-in fade-in duration-300">
                                <div className="relative mb-6">
                                    <div className="absolute inset-0 bg-green-400/30 rounded-full animate-ping"></div>
                                    <div className="relative bg-white p-4 rounded-full shadow-xl border border-green-100 flex items-center justify-center">
                                        <Brain className="w-10 h-10 text-green-600 animate-pulse" />
                                    </div>
                                    <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-yellow-500 animate-bounce" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1">AI is Analyzing</h3>
                                <p className="text-sm text-gray-500 font-medium animate-pulse">Calculating market trends...</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* POPUPS LAYER */}

            <SelectionPopup
                isOpen={activePopup === 'commodity'}
                onClose={() => setActivePopup('none')}
                title="Crop"
                options={commodityOptions}
                onSelect={(val) => setCommodity(val)}
                loading={loadingOptions}
            />

            <SelectionPopup
                isOpen={activePopup === 'state'}
                onClose={() => setActivePopup('none')}
                title="State"
                options={stateOptions}
                onSelect={(val) => handleStateChange(val)}
                loading={loadingOptions}
            />

            <SelectionPopup
                isOpen={activePopup === 'district'}
                onClose={() => setActivePopup('none')}
                title="District"
                options={districtOptions}
                onSelect={(val) => handleDistrictChange(val)}
                loading={loadingOptions}
            />

            <DateSelectionPopup
                isOpen={activePopup === 'date'}
                onClose={() => setActivePopup('none')}
                onSelect={(val) => setDate(val)}
                currentDate={date}
            />

        </div>
    );
}
