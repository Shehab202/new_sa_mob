import AsyncStorage from '@react-native-community/async-storage';
import { createSlice } from "@reduxjs/toolkit";
import { store } from "./store";

const socketReducer = createSlice({
    name: "socket",
    initialState: {
        notifCount: 0,
        messageCount: 0,
        tripsCount: 0,
        order: {},
    },
    reducers: {
        setNotifCount: (state, action) => {
            state.notifCount = action.payload;
        },
        setMessageCount: (state, action) => {
            state.messageCount = action.payload;
        },
        setTripsCount: (state, action) => {
            state.tripsCount = action.payload;
        },
        setOrder: (state, action) => {
            state.order = action.payload;
        },
        clearSocketState: (state, action) => {
            state.notifCount = 0;
            state.messageCount = 0;
            state.tripsCount = 0;
            state.order = {};
        },
    }
});

export const { setNotifCount, setMessageCount, setTripsCount, setOrder, clearSocketState } = socketReducer.actions;
export default socketReducer.reducer;