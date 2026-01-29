import axios from 'axios';

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/auth`;

// Helper to get token
const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

export const authService = {
    // Get current logged-in user details
    getCurrentUser: async () => {
        try {
            const response = await axios.get(`${API_URL}/me`, {
                headers: getAuthHeader()
            });
            if (response.data.success) {
                // Update local storage to keep it fresh
                localStorage.setItem('user', JSON.stringify(response.data.user));
                return response.data.user;
            }
            return null;
        } catch (error) {
            console.error('Error fetching current user:', error);
            return null;
        }
    },

    // Update user profile
    updateProfile: async (userData: any) => {
        try {
            const response = await axios.put(`${API_URL}/me`, userData, {
                headers: getAuthHeader()
            });
            if (response.data.success) {
                // Update local storage
                const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
                const updatedUser = { ...currentUser, ...response.data.user };
                localStorage.setItem('user', JSON.stringify(updatedUser)); // Merge updates
                window.dispatchEvent(new CustomEvent("user-updated", { detail: updatedUser })); // Notify components
                return response.data;
            }
            return null;
        } catch (error) {
            console.error("Error updating profile:", error);
            throw error;
        }
    },

    // Upload Profile Picture
    uploadProfilePicture: async (formData: FormData) => {
        try {
            const response = await axios.post(`${API_URL}/upload-profile-picture`, formData, {
                headers: {
                    ...getAuthHeader(),
                    'Content-Type': 'multipart/form-data',
                }
            });

            if (response.data.success) {
                // Update local storage
                const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
                const updatedUser = { ...currentUser, ...response.data.user };
                localStorage.setItem('user', JSON.stringify(updatedUser)); // Merge updates
                window.dispatchEvent(new CustomEvent("user-updated", { detail: updatedUser })); // Notify components
                return response.data;
            }
            return null;
        } catch (error) {
            console.error("Error uploading profile picture:", error);
            throw error;
        }
    },

    // Remove Profile Picture
    removeProfilePicture: async () => {
        try {
            const response = await axios.post(`${API_URL}/remove-profile-picture`, {}, {
                headers: getAuthHeader()
            });

            if (response.data.success) {
                // Update local storage
                const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
                const updatedUser = { ...currentUser, ...response.data.user };
                localStorage.setItem('user', JSON.stringify(updatedUser));
                window.dispatchEvent(new CustomEvent("user-updated", { detail: updatedUser }));
                return response.data;
            }
            return null;
        } catch (error) {
            console.error("Error removing profile picture:", error);
            throw error;
        }
    },

    // Get Weather
    getWeather: async (location: string) => {
        try {
            const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/weather`, {
                params: { location },
                headers: getAuthHeader()
            });
            return response.data;
        } catch (error) {
            // console.error("Error fetching weather:", error); // Component handles error
            throw error;
        }
    },

    // Logout
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    },

    // Get Token
    getToken: () => {
        return localStorage.getItem('token');
    }
};
