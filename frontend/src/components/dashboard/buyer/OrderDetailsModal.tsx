import { X, Calendar, MapPin, Truck, CheckCircle, Clock, Package, Download, User } from "lucide-react";
import dynamic from "next/dynamic";
import InvoiceDocument from "./InvoiceDocument";

const PDFDownloadLink = dynamic(
    () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
    {
        ssr: false,
        loading: () => <p>Loading PDF...</p>,
    }
);

interface OrderDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    order: any; // Using any for now to match the implicit types from page.tsx, but ideally should be typed
}

export default function OrderDetailsModal({ isOpen, onClose, order }: OrderDetailsModalProps) {
    if (!isOpen || !order) return null;

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'New': return 'bg-purple-100 text-purple-700';
            case 'Accepted': return 'bg-blue-100 text-blue-700';
            case 'Processing': return 'bg-blue-100 text-blue-700';
            case 'Shipped': return 'bg-orange-100 text-orange-700';
            case 'In Transit': return 'bg-yellow-100 text-yellow-800';
            case 'Delivered': return 'bg-green-100 text-green-700';
            case 'Completed': return 'bg-green-100 text-green-700';
            case 'Cancelled': return 'bg-red-100 text-red-700';
            case 'Rejected': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'New': return <Clock className="w-5 h-5" />;
            case 'Accepted': return <Package className="w-5 h-5" />;
            case 'Processing': return <Package className="w-5 h-5" />;
            case 'Shipped': return <Truck className="w-5 h-5" />;
            case 'In Transit': return <Truck className="w-5 h-5" />;
            case 'Delivered': return <CheckCircle className="w-5 h-5" />;
            case 'Completed': return <CheckCircle className="w-5 h-5" />;
            case 'Cancelled': return <X className="w-5 h-5" />;
            case 'Rejected': return <X className="w-5 h-5" />;
            default: return <Package className="w-5 h-5" />;
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl scale-100 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="bg-white p-5 border-b border-gray-100 flex items-center justify-between sticky top-0 z-10">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Order Details</h2>
                        <p className="text-sm text-gray-500 font-medium">#{order.displayId || order.id}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors text-gray-500"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6 space-y-8">
                    {/* Status & Timing */}
                    <div className="bg-gray-50 rounded-2xl p-4 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-gray-500">Status</span>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${getStatusColor(order.status)}`}>
                                {getStatusIcon(order.status)}
                                {order.status}
                            </span>
                        </div>

                        <div className="h-px bg-gray-200"></div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-gray-400 font-bold uppercase mb-1">Order Date</p>
                                <p className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                                    <Calendar className="w-4 h-4 text-gray-400" />
                                    {order.date}
                                </p>
                                <p className="text-xs text-gray-400 font-medium mt-0.5 ml-5.5">10:30 AM</p> {/* Mock time */}
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-bold uppercase mb-1">
                                    {order.status === 'Delivered' ? 'Delivered On' : 'Expected Delivery'}
                                </p>
                                <p className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                                    <Clock className="w-4 h-4 text-gray-400" />
                                    {order.deliveryDate}
                                </p>
                                <p className="text-xs text-gray-400 font-medium mt-0.5 ml-5.5">
                                    {order.status === 'Delivered' ? '02:15 PM' : 'By End of Day'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Product Details */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-900 uppercase mb-3">Items</h3>
                        <div className="flex gap-4 items-start">
                            <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 relative">
                                <img
                                    src={order.image}
                                    alt={order.crop}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-lg font-bold text-gray-900 leading-tight">{order.crop}</h4>
                                <div className="flex items-center gap-2 mt-1">
                                    <User className="w-3.5 h-3.5 text-gray-400" />
                                    <span className="text-sm font-medium text-gray-500">Seller: <span className="text-blue-600">{order.seller}</span></span>
                                </div>
                                <div className="flex items-center justify-between mt-3">
                                    <span className="text-sm font-bold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-md">Qty: {order.quantity}</span>
                                    <span className="text-lg font-black text-gray-900">{order.amount}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Delivery Details Mock */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-900 uppercase mb-3">Delivery Location</h3>
                        <div className="flex items-start gap-3 bg-white border border-gray-100 p-3 rounded-xl shadow-sm">
                            <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 text-sm">FreshMart Warehouse #4</p>
                                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                                    123, Agrotech Park, Industrial Area,<br />
                                    Bangalore, Karnataka - 560100
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Invoice Download Action for Delivered Orders */}
                    {order.status === 'Delivered' && (
                        <div className="pt-4 border-t border-gray-100">
                            <PDFDownloadLink
                                document={<InvoiceDocument order={order} />}
                                fileName={`Invoice_${order.id}.pdf`}
                                className="w-full"
                            >
                                {/* @ts-ignore - react-pdf typings issue with children function */}
                                {({ blob, url, loading, error }) => (
                                    <button
                                        disabled={loading}
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-md shadow-blue-200 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        <Download className="w-5 h-5" />
                                        {loading ? "Generating Invoice..." : "Download Tax Invoice"}
                                    </button>
                                )}
                            </PDFDownloadLink>
                            <p className="text-center text-xs text-gray-400 mt-2">
                                Invoice generated on {order.deliveryDate}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
