import axios from "axios";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/transport`;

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

export const transportService = {
    // Create new transport request
    createTransportRequest: async (orderId: string, details: any) => {
        try {
            // This is a mock endpoint for now, or we can assume it exists
            // In a real app, this would create a record in Transport collection
            // For now, we simulate success
            // const response = await axios.post(`${API_URL}/create`, { orderId, ...details }, getAuthHeader());
            // return response.data;

            // Simulation
            return { success: true, message: "Transport request created" };
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    },

    // Get drivers (mock)
    getAvailableDrivers: async () => {
        return [
            { id: 1, name: "Rajesh Kumar", contact: "+91 98765 11111", vehicle: "Tata Ace" },
            { id: 2, name: "Suresh Singh", contact: "+91 98765 22222", vehicle: "Mahindra Bolero" },
            { id: 3, name: "Amit Yadav", contact: "+91 98765 33333", vehicle: "Eicher Pro" },
        ];
    }
};
