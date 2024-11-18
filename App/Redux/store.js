import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth";
import cartReducer from './cart';
import langReducer from './lang';
import chatReducer from './chat';
import socketReducer from './socket';
import listReducer from './list';
import sliderReducer from './slider';
import networkReducer from './network';
import addressReducer from './address';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        cart: cartReducer,
        lang: langReducer,
        chat: chatReducer,
        socket: socketReducer,
        list: listReducer,
        slider: sliderReducer,
        network: networkReducer,
        address: addressReducer,
    }
});