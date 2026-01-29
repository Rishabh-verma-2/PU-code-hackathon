import axios from "axios";
import { authService } from "./authService";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/cart`;

const getAuthHeader = () => {
    const token = authService.getToken();
    return { headers: { Authorization: `Bearer ${token}` } };
};

export const cartService = {
    getCart: async () => {
        try {
            const response = await axios.get(API_URL, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    addToCart: async (listingId: string, quantity: number) => {
        try {
            const response = await axios.post(`${API_URL}/add`, { listingId, quantity }, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    removeFromCart: async (itemId: string) => {
        try {
            const response = await axios.delete(`${API_URL}/remove/${itemId}`, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    clearCart: async () => {
        try {
            const response = await axios.delete(`${API_URL}/clear`, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    }
};
