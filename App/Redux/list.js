import { createAction, createSlice } from "@reduxjs/toolkit";
import { store } from "./store";

const listReducer = createSlice({
    name: 'list',
    initialState: {
        orderList: false
    },
    reducers: {
        refresh: (state, action) => {
            if (Array.isArray(action.payload)) {
                action.payload.map(item => state[item] = !state[item]);
            } else {
                state[action.payload] = !state[action.payload];
            }
        },
    }
});

export const { refresh } = listReducer.actions;
export default listReducer.reducer;