export interface MandiRecord {
    state: string;
    district: string;
    market: string;
    commodity: string;
    variety: string;
    arrival_date: string;
    min_price: string;
    max_price: string;
    modal_price: string;
}

export interface MandiResponse {
    success: boolean;
    count: number;
    updated: number;
    records: MandiRecord[];
}

const API_Base_URL = `${process.env.NEXT_PUBLIC_API_URL}/mandi`;

export const mandiService = {
    getPrices: async (
        limit: number = 20,
        offset: number = 0,
        filters?: { state?: string; district?: string; mandi?: string; commodity?: string; search?: string }
    ): Promise<MandiResponse> => {
        try {
            const params = new URLSearchParams({
                limit: limit.toString(),
                offset: offset.toString(),
                ...filters
            });

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

            const response = await fetch(`${API_Base_URL}?${params.toString()}`, {
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error("Failed to fetch mandi prices:", error);
            throw error;
        }
    },



    getFilterOptions: async (
        filters?: { state?: string; district?: string; mandi?: string; commodity?: string }
    ): Promise<{ filters: { states: string[]; districts: string[]; mandis: string[]; commodities: string[] } }> => {
        try {
            const params = new URLSearchParams(filters as any);
            const response = await fetch(`${API_Base_URL}/filters?${params.toString()}`);
            if (!response.ok) throw new Error("Failed to fetch filters");
            return await response.json();
        } catch (error) {
            console.error("Failed to fetch filter options:", error);
            return { filters: { states: [], districts: [], mandis: [], commodities: [] } };
        }
    }
};
