"use client";

import { useState, useEffect } from "react";
import { X, Truck, User, Phone, MapPin, Package } from "lucide-react";
import { transportService } from "@/services/transportService";
import toast from "react-hot-toast";

interface DispatchModalProps {
    order: any;
    onClose: () => void;
    onConfirm: (details?: any) => void;
}

export default function DispatchModal({ order, onClose, onConfirm }: DispatchModalProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [driver, setDriver] = useState("");
    const [vehicle, setVehicle] = useState("");
    const [contact, setContact] = useState("");
    const [availableDrivers, setAvailableDrivers] = useState<any[]>([]);

    useEffect(() => {
        fetchDrivers();
    }, []);

    const fetchDrivers = async () => {
        const drivers = await transportService.getAvailableDrivers();
        setAvailableDrivers(drivers);
    };

    const handleDriverSelect = (e: any) => {
        const driverId = e.target.value;
        const selected = availableDrivers.find(d => d.id == driverId);
        if (selected) {
            setDriver(selected.name);
            setVehicle(selected.vehicle);
            setContact(selected.contact);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Pass details back to parent to handle the actual dispatch update
        onConfirm({
            driver,
            vehicle,
            contact
        });
        setIsLoading(false);
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <Truck className="w-6 h-6 text-purple-600" />
                        Dispatch Order
                    </h3>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <div className="p-6 bg-purple-50 space-y-3">
                    <div className="flex justify-between text-sm">
                        <span className="text-purple-900/60 font-bold">Order ID</span>
                        <span className="font-bold text-purple-900">{order.id}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-purple-900/60 font-bold">Destination</span>
                        <span className="font-bold text-purple-900 text-right max-w-[200px] truncate">{order.location}</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Select Available Driver</label>
                        <select
                            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 transition-all font-medium"
                            onChange={handleDriverSelect}
                            defaultValue=""
                        >
                            <option value="" disabled>Choose a driver...</option>
                            {availableDrivers.map(d => (
                                <option key={d.id} value={d.id}>{d.name} ({d.vehicle})</option>
                            ))}
                        </select>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-2 text-gray-500 font-bold">Or Enter Details Manually</span>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Driver Name"
                                value={driver}
                                onChange={e => setDriver(e.target.value)}
                                className="w-full pl-10 p-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 transition-all text-sm font-bold"
                                required
                            />
                        </div>
                        <div className="relative">
                            <Truck className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Vehicle Number / Model"
                                value={vehicle}
                                onChange={e => setVehicle(e.target.value)}
                                className="w-full pl-10 p-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 transition-all text-sm font-bold"
                                required
                            />
                        </div>
                        <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Driver Contact"
                                value={contact}
                                onChange={e => setContact(e.target.value)}
                                className="w-full pl-10 p-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 transition-all text-sm font-bold"
                                required
                            />
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700 transition-all shadow-lg shadow-purple-200 disabled:opacity-70 flex items-center justify-center gap-2"
                        >
                            {isLoading ? "Assigning..." : "Assign & Dispatch"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
