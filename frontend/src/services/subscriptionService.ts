import axios from "axios";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/subscriptions`;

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

export const subscriptionService = {
    // Create Subscription
    createSubscription: async (plan: string, billingCycle: string, amount: number) => {
        try {
            const response = await axios.post(
                `${API_URL}`,
                { plan, billingCycle, amount },
                getAuthHeader()
            );
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    // Get My Subscription
    getMySubscription: async () => {
        try {
            const response = await axios.get(`${API_URL}/current`, getAuthHeader());
            return response.data;
        } catch (error: any) {
            console.error("Fetch subscription error:", error);
            // Don't throw for GET, just return empty/null if failed
            return { success: false, subscription: null };
        }
    },

    // Cancel Subscription
    cancelSubscription: async () => {
        try {
            const response = await axios.put(`${API_URL}/cancel`, {}, getAuthHeader());
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    }
};
