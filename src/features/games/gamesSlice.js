import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { gamesService } from '../../services/service';

// --- Thunks ---

export const fetchGames = createAsyncThunk(
    'games/fetchGames',
    async (page = 1, { rejectWithValue }) => {
        try {
            return await gamesService.getAllGames(page);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const searchGames = createAsyncThunk(
    'games/searchGames',
    async ({ query, page = 1 }, { rejectWithValue }) => {
        try {
            return await gamesService.searchGames(query, page);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchGameDetails = createAsyncThunk(
    'games/fetchGameDetails',
    async (id, { rejectWithValue }) => {
        try {
            return await gamesService.getGameDetails(id);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchPopularGames = createAsyncThunk(
    'games/fetchPopularGames',
    async (_, { rejectWithValue }) => {
        try {
            return await gamesService.getPopularGames();
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchGamesByTag = createAsyncThunk(
    'games/fetchGamesByTag',
    async ({ tagId, page = 1 }, { rejectWithValue }) => {
        try {
            return await gamesService.getGamesByTag(tagId, page);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchGamesByGenre = createAsyncThunk(
    'games/fetchGamesByGenre',
    async ({ genreId, page = 1 }, { rejectWithValue }) => {
        try {
            return await gamesService.getGamesByGenre(genreId, page);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchPublishers = createAsyncThunk(
    'games/fetchPublishers',
    async ({ query, page = 1 }, { rejectWithValue }) => {
        try {
            return await gamesService.searchPublishers(query, page);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchPublisherDetails = createAsyncThunk(
    'games/fetchPublisherDetails',
    async (id, { rejectWithValue }) => {
        try {
            return await gamesService.getPublisherDetails(id);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchGamesByPublisher = createAsyncThunk(
    'games/fetchGamesByPublisher',
    async ({ publisherId, page = 1 }, { rejectWithValue }) => {
        try {
            return await gamesService.getGamesByPublisher(publisherId, page);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

// --- Initial State ---

const loadFavorites = () => {
    try {
        const serializedState = localStorage.getItem('favorites');
        if (serializedState === null) {
            return [];
        }
        return JSON.parse(serializedState);
    } catch {
        return [];
    }
};

const initialState = {
    list: [],
    currentGame: null,
    totalCount: 0,
    popularGames: [],
    publishers: [],
    currentPublisher: null,
    totalPublishersCount: 0,
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    favorites: loadFavorites(),
};

// --- Slice ---

const gamesSlice = createSlice({
    name: 'games',
    initialState,
    reducers: {
        toggleFavorite: (state, action) => {
            const game = action.payload;
            const exists = state.favorites.find(fav => fav.id === game.id);

            if (exists) {
                state.favorites = state.favorites.filter(fav => fav.id !== game.id);
            } else {
                state.favorites.push(game);
            }

            localStorage.setItem('favorites', JSON.stringify(state.favorites));
        },
        clearCurrentGame: (state) => {
            state.currentGame = null;
        },
        clearCurrentPublisher: (state) => {
            state.currentPublisher = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch Games
            .addCase(fetchGames.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchGames.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload.results;
                state.totalCount = action.payload.count;
            })
            .addCase(fetchGames.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })
            // Search Games
            .addCase(searchGames.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(searchGames.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload.results;
                state.totalCount = action.payload.count;
            })
            .addCase(searchGames.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })
            // Game Details
            .addCase(fetchGameDetails.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchGameDetails.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.currentGame = action.payload;
            })
            .addCase(fetchGameDetails.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })
            // Popular Games
            .addCase(fetchPopularGames.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchPopularGames.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.popularGames = action.payload.results;
            })
            .addCase(fetchPopularGames.rejected, (state) => {
                state.status = 'failed';
            })
            // Tags & Genres
            .addCase(fetchGamesByTag.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchGamesByTag.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload.results;
                state.totalCount = action.payload.count;
            })
            .addCase(fetchGamesByTag.rejected, (state) => {
                state.status = 'failed';
            })
            .addCase(fetchGamesByGenre.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchGamesByGenre.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload.results;
                state.totalCount = action.payload.count;
            })
            .addCase(fetchGamesByGenre.rejected, (state) => {
                state.status = 'failed';
            })
            // Publishers
            .addCase(fetchPublishers.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchPublishers.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.publishers = action.payload.results;
                state.totalPublishersCount = action.payload.count;
            })
            .addCase(fetchPublishers.rejected, (state) => {
                state.status = 'failed';
            })
            .addCase(fetchPublisherDetails.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchPublisherDetails.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.currentPublisher = action.payload;
            })
            .addCase(fetchPublisherDetails.rejected, (state) => {
                state.status = 'failed';
            })
            .addCase(fetchGamesByPublisher.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchGamesByPublisher.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload.results;
                state.totalCount = action.payload.count;
            });
    },
});

export const { toggleFavorite, clearCurrentGame, clearCurrentPublisher } = gamesSlice.actions;

export default gamesSlice.reducer;
