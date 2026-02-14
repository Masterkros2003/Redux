import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { eventsService } from '../../services/service'; // Assuming service is in services/service.js

// --- Thunks ---

export const fetchEvents = createAsyncThunk(
    'events/fetchEvents',
    async (_, { rejectWithValue }) => {
        try {
            const events = await eventsService.fetchEvents(); // No args needed for mock
            return events;
        } catch {
            return rejectWithValue("Failed to fetch events");
        }
    }
);

// --- Initial State ---

const loadJoinedEvents = () => {
    try {
        const serializedState = localStorage.getItem('joinedEvents');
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
    joinedEvents: loadJoinedEvents(),
    status: 'idle',
    error: null,
};

// --- Slice ---

const eventsSlice = createSlice({
    name: 'events',
    initialState,
    reducers: {
        joinEvent: (state, action) => {
            const eventToJoin = action.payload;
            // Check if already joined
            if (!state.joinedEvents.find(e => e.id === eventToJoin.id)) {
                state.joinedEvents.push(eventToJoin);
                localStorage.setItem('joinedEvents', JSON.stringify(state.joinedEvents));
            }
        },
        leaveEvent: (state, action) => {
            const eventId = action.payload; // payload is just the ID here, or object? Let's use ID for removal
            state.joinedEvents = state.joinedEvents.filter(e => e.id !== eventId);
            localStorage.setItem('joinedEvents', JSON.stringify(state.joinedEvents));
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchEvents.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchEvents.fulfilled, (state, action) => {
                state.status = 'succeeded';
                // The mock service returns the array of events directly
                // If it was valid mock data from service.js
                if (Array.isArray(action.payload)) {
                    state.list = action.payload;
                } else if (action.payload && action.payload.events) {
                    // Just in case structure changes
                    state.list = action.payload.events;
                }

            })
            .addCase(fetchEvents.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export const { joinEvent, leaveEvent } = eventsSlice.actions;

export default eventsSlice.reducer;
