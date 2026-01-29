import axios from "axios";

// Helper to get auth header (token)
const getAuthHeader = () => {
    if (typeof window !== "undefined") {
        const token = localStorage.getItem("token");
        return {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        };
    }
    return {};
};

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/orders`;

export const farmerOrderService = {
    // Get incoming orders
    getIncomingOrders: async () => {
        try {
            const response = await axios.get(`${API_URL}/received`, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    // Update order status (Accept/Reject/In Transit)
    updateOrderStatus: async (id: string, status: string, logisticsDetails?: any) => {
        try {
            const payload: any = { status };
            if (logisticsDetails) {
                payload.logisticsDetails = logisticsDetails;
            }
            const response = await axios.patch(`${API_URL}/${id}/status`, payload, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    // Get Order Details
    getOrderDetails: async (id: string) => {
        try {
            const response = await axios.get(`${API_URL}/${id}`, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    }
};
