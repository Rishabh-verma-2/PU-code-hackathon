import axios from 'axios';

// Using Google News RSS for Agriculture India (More reliable uptime)
const RSS_URL = "https://news.google.com/rss/search?q=agriculture+india&hl=en-IN&gl=IN&ceid=IN:en";
const API_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_URL)}`;

export interface NewsArticle {
    id: string;
    title: string;
    description: string;
    link: string;
    pubDate: string;
    image?: string;
    source: string;
}

// Fallback data in case the external API fails (to prevent empty page)
const FALLBACK_NEWS: NewsArticle[] = [
    {
        id: "fallback-1",
        title: "Cabinet increases MSP for Rabi Crops for Marketing Season 2025-26",
        description: "The Cabinet Committee on Economic Affairs chaired by Prime Minister Shri Narendra Modi has approved the increase in the Minimum Support Prices (MSP) for all mandated Rabi Crops.",
        link: "https://pib.gov.in/PressReleasePage.aspx?PRID=2065389",
        pubDate: new Date().toISOString(),
        image: "https://plus.unsplash.com/premium_photo-1661962692059-55d5a4319814?auto=format&fit=crop&q=80&w=800",
        source: "PIB (Backup)"
    },
    {
        id: "fallback-2",
        title: "Digital Agriculture Mission: Moving towards smart farming",
        description: "New initiatives to integrate AI and ML in farming practices to boost yield and reduce input costs.",
        link: "https://agricoop.nic.in",
        pubDate: new Date().toISOString(),
        image: "https://plus.unsplash.com/premium_photo-1682145730713-34b29e7d8dce?auto=format&fit=crop&q=80&w=800",
        source: "Ministry of Agriculture (Backup)"
    },
    {
        id: "fallback-3",
        title: "India's agricultural exports vary across commodities",
        description: "Recent trends show a significant rise in the export of non-basmati rice and sugar.",
        link: "https://apeda.gov.in",
        pubDate: new Date().toISOString(),
        image: "https://images.unsplash.com/photo-1595839052001-f9db170940dc?auto=format&fit=crop&q=80&w=800",
        source: "APEDA (Backup)"
    }
];

export const newsService = {
    getLatestNews: async (): Promise<NewsArticle[]> => {
        try {
            const response = await axios.get(API_URL);

            if (response.status === 200 && response.data.items) {
                return response.data.items.map((item: any, index: number) => ({
                    id: item.guid || `news-${index}`,
                    title: item.title,
                    description: item.description || "Click to read the full story.",
                    link: item.link,
                    pubDate: item.pubDate,
                    // Use a nice default Unsplash image if RSS image is missing
                    image: item.enclosure?.link || item.thumbnail || "https://plus.unsplash.com/premium_photo-1678344170545-53ed709bebb4?auto=format&fit=crop&q=80&w=800",
                    source: item.source || "Google News"
                }));
            }
            // If response structure is invalid, throw to trigger fallback
            throw new Error("Invalid API response");
        } catch (error) {
            console.error("Failed to fetch news from API, loading fallback data:", error);
            // Return fallback data instead of empty array
            return FALLBACK_NEWS;
        }
    }
};
