const API_KEY = import.meta.env.VITE_RAWG_API_KEY;
const BASE_URL = 'https://api.rawg.io/api';

// --- GAMES SERVICE ---

/**
 * Helper function for fetch requests
 */
const fetchFromApi = async (endpoint, params = '') => {
    try {
        const url = `${BASE_URL}/${endpoint}?key=${API_KEY}${params}`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Error fetching ${endpoint}: ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        console.error(`API Error (${endpoint}):`, error);
        throw error;
    }
};

export const gamesService = {
    getPopularGames: () => fetchFromApi('games', '&ordering=-added&page_size=10'),
    searchGames: (query, page = 1) => fetchFromApi('games', `&search=${query}&page=${page}&page_size=20`),
    getGameDetails: (id) => fetchFromApi(`games/${id}`),
    getAllGames: (page = 1) => fetchFromApi('games', `&page=${page}&page_size=20`),
    getGamesByTag: (tagId, page = 1) => fetchFromApi('games', `&tags=${tagId}&page=${page}&page_size=20`),
    getGamesByGenre: (genreId, page = 1) => fetchFromApi('games', `&genres=${genreId}&page=${page}&page_size=20`),
    getPublisherDetails: (publisherId) => fetchFromApi(`publishers/${publisherId}`),
    getGamesByPublisher: (publisherId, page = 1) => fetchFromApi('games', `&publishers=${publisherId}&page=${page}&page_size=20`),
    searchPublishers: (query, page = 1) => fetchFromApi('publishers', `&search=${query}&page=${page}&page_size=20`),
};

// --- EVENTS SERVICE (MOCK) ---

const mockEvents = [
    {
        id: 1,
        title: "Gaming Expo 2025",
        location: "New York",
        image: "https://placehold.co/600x400/2dd4bf/ffffff?text=Gaming+Expo+2025",
        description: "The biggest gaming event of the year.",
        date: "2025-06-15"
    },
    {
        id: 2,
        title: "Indie Game Developers Meetup",
        location: "San Francisco",
        image: "https://placehold.co/600x400/818cf8/ffffff?text=Indie+Dev+Meetup",
        description: "Connect with fellow indie devs and showcase your work.",
        date: "2025-07-20"
    },
    {
        id: 3,
        title: "Esports Championship",
        location: "Los Angeles",
        image: "https://placehold.co/600x400/f472b6/ffffff?text=Esports+Championship",
        description: "Watch the top teams compete for glory.",
        date: "2025-08-10"
    },
    {
        id: 4,
        title: "Retro Gaming Night",
        location: "Chicago",
        image: "https://placehold.co/600x400/fbbf24/ffffff?text=Retro+Gaming+Night",
        description: "Relive the classics with standard consoles and arcade machines.",
        date: "2025-09-05"
    },
];

export const eventsService = {
    fetchEvents: () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(mockEvents);
            }, 500); // Simulate network delay
        });
    },
};
