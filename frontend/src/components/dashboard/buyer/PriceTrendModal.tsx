"use client";

import { useState } from "react";

interface PriceTrendModalProps {
    isOpen: boolean;
    onClose: () => void;
    crop: {
        name: string;
        price: string;
        unit?: string;
        trend: 'up' | 'down' | 'stable';
        updatedAt: string;
    } | null;
}

export default function PriceTrendModal({ isOpen, onClose, crop }: PriceTrendModalProps) {
    const [timeRange, setTimeRange] = useState<'1D' | '7D' | '1M'>('7D');

    if (!isOpen || !crop) return null;

    // Mock data for the graph (normalized 0-100 for height)
    const mockGraphData = {
        '1D': [40, 60, 45, 70, 50, 75, 65, 80],
        '7D': [50, 40, 60, 55, 70, 65, 80],
        '1M': [30, 45, 40, 60, 55, 75, 70, 65, 80, 75]
    };

    // Mock labels for the X-axis
    const mockLabels = {
        '1D': ['9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm', '4pm'],
        '7D': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        '1M': ['W1', 'W2', 'W3', 'W4', 'W1', 'W2', 'W3', 'W4', 'W1', 'W2'] // Just placeholder
    };

    const data = mockGraphData[timeRange];
    const labels = mockLabels[timeRange];

    // Helper to generate SVG points
    const getSvgPoints = () => {
        const width = 100; // viewbox width
        const height = 100; // viewbox height
        const step = width / (data.length - 1);

        return data.map((val, i) => {
            const x = i * step;
            const y = height - val; // invert because SVG y is down
            return `${x},${y}`;
        }).join(' ');
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl z-10 overflow-hidden animate-fade-in-up">
                {/* Header */}
                <div className="p-6 pb-2 border-b border-gray-100 flex justify-between items-start">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">{crop.name}</h2>
                        <p className="text-sm text-gray-500">Mandi Market Updates</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                    >
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <div className="p-6 pt-4">
                    {/* Current Price */}
                    <div className="flex items-end gap-2 mb-6">
                        <h3 className="text-3xl font-extrabold text-gray-900">₹ {crop.price}</h3>
                        <span className="text-sm text-gray-400 font-medium mb-1">/{crop.unit || 'quintal'}</span>
                        <span className={`mb-1 px-2 py-0.5 rounded text-xs font-bold ${crop.trend === 'up' ? 'bg-green-100 text-green-700' : crop.trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                            {crop.trend === 'up' ? '▲ Rising' : crop.trend === 'down' ? '▼ Falling' : '● Stable'}
                        </span>
                    </div>

                    {/* Time Range Tabs */}
                    <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
                        {(['1D', '7D', '1M'] as const).map((range) => (
                            <button
                                key={range}
                                onClick={() => setTimeRange(range)}
                                className={`flex-1 py-1.5 text-sm font-bold rounded-lg transition-all ${timeRange === range ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                {range}
                            </button>
                        ))}
                    </div>

                    {/* SVG Line Graph Visualization */}
                    <div className="mb-6">
                        <div className="h-32 w-full bg-gradient-to-b from-blue-50/50 to-transparent rounded-lg border-b border-gray-200 relative">
                            <svg
                                viewBox="0 0 100 100"
                                preserveAspectRatio="none"
                                className="w-full h-full overflow-visible"
                            >
                                {/* Area Fill (Optional) */}
                                <path
                                    d={`M0,100 ${getSvgPoints().split(' ').map(p => 'L' + p).join(' ')} L100,100 Z`}
                                    className="fill-blue-100/50 stroke-none"
                                />
                                {/* Main Line */}
                                <polyline
                                    fill="none"
                                    stroke="#2563eb" // Blue-600
                                    strokeWidth="3"
                                    points={getSvgPoints()}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                {/* Points */}
                                {data.map((val, i) => {
                                    const width = 100;
                                    const step = width / (data.length - 1);
                                    const x = i * step;
                                    const y = 100 - val;
                                    return (
                                        <circle key={i} cx={x} cy={y} r="1.5" className="fill-white stroke-blue-600 stroke-2" />
                                    );
                                })}
                            </svg>
                        </div>
                        {/* X-Axis Labels */}
                        <div className="flex justify-between px-1 mt-2">
                            {labels.filter((_, i) => i % (timeRange === '1M' ? 3 : 1) === 0).map((label, i) => ( // Filter labels for 1M to avoid crowd
                                <span key={i} className="text-[10px] text-gray-400 font-medium uppercase">{label}</span>
                            ))}
                        </div>
                    </div>

                    {/* Key Stats Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-3 rounded-xl">
                            <p className="text-xs text-gray-500 font-bold uppercase">High (24h)</p>
                            <p className="font-bold text-gray-900">₹ {parseInt(crop.price.replace(/,/g, '')) + 50}</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-xl">
                            <p className="text-xs text-gray-500 font-bold uppercase">Low (24h)</p>
                            <p className="font-bold text-gray-900">₹ {parseInt(crop.price.replace(/,/g, '')) - 120}</p>
                        </div>
                    </div>

                    <div className="mt-4 text-center">
                        <p className="text-xs text-gray-400">
                            Last active: <span className="font-medium text-gray-600">{crop.updatedAt}</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
