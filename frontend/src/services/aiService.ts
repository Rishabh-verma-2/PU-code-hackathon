const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const aiService = {
    getGeminiInsight: async (): Promise<{ success: boolean; recommendation: string }> => {
        try {
            const response = await fetch(`${API_URL}/ai/gemini-insight`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Failed to fetch AI insights", error);
            return { success: false, recommendation: "" };
        }
    }
};
