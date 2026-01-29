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

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/buyer`;

export const orderService = {
    // Create new order
    createOrder: async (orderData: any) => {
        try {
            const response = await axios.post(`${API_URL}/orders/create`, orderData, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    // Get all orders for buyer
    getMyOrders: async () => {
        try {
            const response = await axios.get(`${API_URL}/orders`, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    // Get Single Order
    getOrderById: async (id: string) => {
        try {
            const response = await axios.get(`${API_URL}/orders/${id}`, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    // Confirm Order
    confirmOrder: async (id: string) => {
        try {
            const response = await axios.post(`${API_URL}/orders/${id}/confirm`, {}, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    }
};
