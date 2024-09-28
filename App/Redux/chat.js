import AsyncStorage from '@react-native-community/async-storage';
import { createSlice } from "@reduxjs/toolkit";
import { store } from "./store";

const chatReducer = createSlice({
    name: "chat",
    initialState: {
        messages: [],
        typing: false,
        loadingChat: false,
        chatPageCount: null,
        chatId: null,
        newMessage: false,
    },
    reducers: {
        setIsTyping: (state, action) => {
            state.typing = action.payload;
        },
        setMessages: (state, action) => {
            state.messages = [...state.messages, ...action.payload.messages];
            state.loadingChat = false;
            state.typing = false;
            state.chatPageCount = action.payload.chatPageCount
        },
        setMessage: (state, action) => {
            state.messages = [...action.payload, ...state.messages];
            state.typing = false; 
            state.newMessage = !state.newMessage;
        },
        setGettingChat: (state, action) => {
            state.typing = false; 
            state.loadingChat = true; 
            state.chatPageCount = null;
        },
        setClearChat: (state, action) => {
            state.messages = []; 
            state.typing = false; 
            state.loadingChat = false; 
            state.chatPageCount = null; 
            state.chatId = null;
        },
    }
});

export const { setIsTyping, setMessages, setMessage, setGettingChat, setClearChat } = chatReducer.actions;
export default chatReducer.reducer;