import AsyncStorage from '@react-native-community/async-storage';
import { createSlice } from "@reduxjs/toolkit";
import { store } from "./store";

const socketReducer = createSlice({
    name: "socket",
    initialState: {
        notifCount: 0,
    },
    reducers: {
        setNotifCount: (state, action) => {
            state.notifCount = action.payload;
        },
        clearSocketState: (state, action) => {
            state.notifCount = 0;
        },
    }
});

export const getNotifCount = async () => {
    try {
        let count = await AsyncStorage.getItem('NotifCount');
        if (JSON.parse(count)) {
            store.dispatch(setNotifCount(JSON.parse(count)));
        }
    }
    catch (error) {

    }
}

export const setNotifCountSotrage = async (count) => {
    store.dispatch(setNotifCount(count));
    try {
        await AsyncStorage.setItem('NotifCount', JSON.stringify(count));
    }
    catch (error) {

    }
}

export const { setNotifCount, clearSocketState } = socketReducer.actions;
export default socketReducer.reducer;