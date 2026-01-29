import axios from "axios";
import { authService } from "./authService";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/buyer`;

const getAuthHeader = () => {
    const token = authService.getToken();
    return { headers: { Authorization: `Bearer ${token}` } };
};

export const sellerService = {
    getSellerProfile: async (id: string) => {
        try {
            // Passing auth header optionally if user is logged in, but better to check token availability
            const header = authService.getToken() ? getAuthHeader() : {};
            const response = await axios.get(`${API_URL}/seller/${id}`, header);
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    toggleSaveSeller: async (sellerId: string) => {
        try {
            const response = await axios.post(`${API_URL}/save-seller`, { sellerId }, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    getSavedSellers: async () => {
        try {
            const response = await axios.get(`${API_URL}/saved-sellers`, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    getNearbySellers: async () => {
        try {
            const response = await axios.get(`${API_URL}/nearby-sellers`, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    }
};
