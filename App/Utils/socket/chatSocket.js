/* eslint-disable radix */
import io from 'socket.io-client';
import { API_SOKET, API_ENDPOINT } from '../../configs';
import axios from 'axios';
// import { showError, showSuccess } from '../../ui';
import { store } from '../../Redux/store';
import { setMessageCount } from '../../Redux/socket';
import { setClearChat, setGettingChat, setIsTyping, setMessage, setMessages } from '../../Redux/chat';
import { getChatApi, sendMessageApi } from '../api';
import { refresh } from '../../Redux/list';

let ChatSocket = null;
export const openChatSocket = () => {
    ChatSocket = io(`${API_SOKET}/chat`, {
        query: store.getState().auth.token
            ? {
                id: store.getState().auth.user.id,
            }
            : {},
    });

    ChatSocket.on('connect', () => { console.log("---------------------------------") });

    ChatSocket.on('NewMessageCount', data => {
        console.log('NewMessageCount ', data);
        store.dispatch(setMessageCount(data.chatCount))
    });

    ChatSocket.on('NewMessage', data => {
        store.dispatch(refresh('chatList'));
        let message = {
            text: data.message.message.text ? data.message.message.text : undefined,
            image: data.message.message.image
                ? `${API_ENDPOINT}${data.message.message.image}`
                : undefined,
            sender: data.message.sender,
            receiver: data.message.receiver,
            id: data.message.id,
            createdAt: data.message.createdAt,
        };
        store.dispatch(setMessage([message]))
    });

    ChatSocket.on('Typing', data => {
        if (parseInt(data.trip.id) === store.getState().chat.tripId) {
            store.dispatch(setIsTyping(true));
        }
    });

    ChatSocket.on('StopTyping', data => {
        if (parseInt(data.trip.id) === store.getState().chat.tripId) {
            store.dispatch(setIsTyping(false));
        }
    });
};

export const getChatforContact = async (user, page) => {
    if (page === 1) {
        store.dispatch(setClearChat())
    }
    store.dispatch(refresh('chatList'));
    store.dispatch(setGettingChat());
    try {
        let res = await getChatApi(page);
        let messages = [];
        // showSuccess(JSON.stringify(res.data.data));
        res.data.data.map((message, index) => {
            messages.push({
                text: message.message.text ? message.message.text : undefined,
                image: message.message.image
                    ? `${API_ENDPOINT}${message.message.image}`
                    : undefined,
                sender: message.sender,
                receiver: message.receiver,
                id: message.id,
                createdAt: message.createdAt,
            });
        });
        store.dispatch(setMessages({ messages: messages, chatPageCount: res.data.pageCount }));
    }
    catch (error) {
        store.dispatch(setMessages({ messages: [], chatPageCount: null }));
    }
};

export const sendMessageToContact = async (data, message, clear, onError) => {
    dispatch({ type: REFRESH_LIST, list: 'chatList' });
    try {
        let res = await sendMessageApi(data);
        store.dispatch(setMessage([message]))
        if (clear) {
            clear();
        }
    }
    catch (error) {
        if (onError) {
            onError();
        }
        if (!error.response) {
            // showError(I18n.t('error'));
            return;
        } else if (error.response.data.error) {
            // showError(error.response.data.error);
        } else {
            // showError(error.response.data.errors);
        }
    }
};

export const setTyping = async (data, flag) => {
    if (flag) {
        ChatSocket.emit('Typing', data);
    } else {
        ChatSocket.emit('StopTyping', data);
    }
};

export const updateSeen = async data => {
    // console.log('UpdateSeenUpdateSeenUpdateSeenUpdateSeenUpdateSeen')
    dispatch({ type: REFRESH_LIST, list: 'chatList' });
    ChatSocket.emit('UpdateSeen');
};

export const clearChat = async () => {
    store.dispatch(setClearChat());
};

export const closeChatSocket = () => {
    if (ChatSocket) {
        ChatSocket.disconnect();
    }
}
