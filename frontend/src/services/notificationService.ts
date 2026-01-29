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

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/notifications`;

export interface Notification {
    _id: string;
    type: 'ORDER_PLACED' | 'ORDER_ACCEPTED' | 'ORDER_REJECTED' | 'ORDER_SHIPPED' | 'ORDER_COMPLETED' | 'PAYMENT_RECEIVED' | 'SYSTEM';
    message: string;
    isRead: boolean;
    createdAt: string;
    relatedId?: string;
}

export const notificationService = {
    // Get My Notifications
    getMyNotifications: async () => {
        try {
            const response = await axios.get(`${API_URL}`, getAuthHeader());
            return response.data;
        } catch (error: any) {
            console.error("Fetch notifications error:", error);
            return { success: false, notifications: [] };
        }
    },

    // Mark as Read
    markAsRead: async (id: string) => {
        try {
            const response = await axios.put(`${API_URL}/${id}/read`, {}, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    // Mark All as Read
    markAllAsRead: async () => {
        try {
            const response = await axios.put(`${API_URL}/read-all`, {}, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    }
};
