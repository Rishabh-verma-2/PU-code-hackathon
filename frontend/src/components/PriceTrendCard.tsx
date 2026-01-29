'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowUpRight, ArrowDownRight, TrendingUp, AlertCircle, Loader2 } from 'lucide-react';

interface PredictionData {
    commodity: string;
    predictedPrice: number;
    currentPrice: number;
    trend: 'Rising' | 'Falling';
    advice: string;
    confidenceScore: number;
    percentageChange: number;
    predictionDate: string;
}

const PriceTrendCard = ({ commodity }: { commodity: string }) => {
    const [data, setData] = useState<PredictionData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPrediction = async () => {
            try {
                setLoading(true);
                // Ensure this URL matches your backend
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/predictions/${commodity}`);
                setData(response.data);
                setError(null);
            } catch (err) {
                console.error(err);
                setError('Prediction data unavailable');
            } finally {
                setLoading(false);
            }
        };

        if (commodity) {
            fetchPrediction();
        }
    }, [commodity]);

    if (loading) return (
        <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 flex items-center justify-center h-48">
            <Loader2 className="h-8 w-8 animate-spin text-green-600" />
        </div>
    );

    if (error || !data) return (
        <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 h-48 flex flex-col items-center justify-center text-gray-500">
            <AlertCircle className="h-8 w-8 mb-2" />
            <p>{error || 'No data'}</p>
        </div>
    );

    const isRising = data.trend === 'Rising';

    return (
        <div className="relative overflow-hidden bg-white rounded-xl shadow-lg border border-gray-100 p-6 transition-all hover:shadow-xl">
            <div className={`absolute top-0 right-0 p-3 opacity-10 ${isRising ? 'text-green-600' : 'text-red-500'}`}>
                <TrendingUp size={100} />
            </div>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">AI Price Forecast</h3>
                        <h2 className="text-2xl font-bold text-gray-800 mt-1">{data.commodity}</h2>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold border ${isRising ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'
                        }`}>
                        {data.confidenceScore}% Confidence
                    </div>
                </div>

                <div className="flex items-baseline space-x-2 my-4">
                    <span className="text-4xl font-extrabold text-gray-900">₹{data.predictedPrice.toFixed(0)}</span>
                    <span className="text-gray-500 text-sm">/ quintal (Next 7 Days)</span>
                </div>

                <div className="flex items-center space-x-2 mb-6">
                    <div className={`flex items-center px-2 py-0.5 rounded text-sm font-semibold ${isRising ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'
                        }`}>
                        {isRising ? <ArrowUpRight className="h-4 w-4 mr-1" /> : <ArrowDownRight className="h-4 w-4 mr-1" />}
                        {Math.abs(data.percentageChange).toFixed(1)}%
                    </div>
                    <span className="text-sm text-gray-500">vs Current (₹{data.currentPrice})</span>
                </div>

                <div className={`p-4 rounded-lg border-l-4 ${isRising ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'
                    }`}>
                    <p className="text-sm font-bold text-gray-700 uppercase mb-1">AI Recommendation</p>
                    <p className={`text-lg font-bold ${isRising ? 'text-green-700' : 'text-red-700'}`}>
                        {data.advice}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Based on 2-year historical analysis</p>
                </div>
            </div>
        </div>
    );
};

export default PriceTrendCard;
