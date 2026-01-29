import axios from 'axios';

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/listings`;

export const listingService = {
    // Get all active listings (for Buyers - Public)
    getAllListings: async () => {
        try {
            const token = localStorage.getItem('token');
            const headers: any = {};
            if (token) {
                headers.Authorization = `Bearer ${token}`;
            }

            const response = await axios.get(`${API_URL}/`, { headers });
            return response.data;
        } catch (error: any) {
            console.error("Error fetching all listings:", error);
            throw error.response?.data || error.message;
        }
    },

    // Get all listings for the current farmer
    getMyListings: async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`${API_URL}/my-listings`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error: any) {
            console.error("Error fetching listings:", error);
            throw error.response?.data || error.message;
        }
    },

    // Get a single listing by ID
    getListingById: async (id: string) => {
        try {
            const token = localStorage.getItem('token');
            const headers: any = {};
            if (token) headers.Authorization = `Bearer ${token}`;

            const response = await axios.get(`${API_URL}/${id}`, { headers });
            return response.data;
        } catch (error: any) {
            console.error("Error fetching listing:", error);
            throw error.response?.data || error.message;
        }
    },

    // Create a new listing (supports images)
    createListing: async (formData: FormData) => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.post(`${API_URL}/`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response.data;
        } catch (error: any) {
            console.error("Error creating listing:", error);
            throw error.response?.data || error.message;
        }
    },

    // Update a listing
    updateListing: async (id: string, formData: FormData) => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.put(`${API_URL}/${id}`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response.data;
        } catch (error: any) {
            console.error("Error updating listing:", error);
            throw error.response?.data || error.message;
        }
    },

    // Delete a listing
    deleteListing: async (id: string) => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.delete(`${API_URL}/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error: any) {
            console.error("Error deleting listing:", error);
            throw error.response?.data || error.message;
        }
    }
};
