import io from 'socket.io-client';
import { Platform } from 'react-native';
import { API_SOKET } from '../../configs';
import { logoutFn } from '../../Redux/auth';
import AsyncStorage from '@react-native-community/async-storage';
import VersionCheck from 'react-native-version-check';
import { store } from '../../Redux/store';
import { setCompany, updateUser } from '../../Redux/auth';
import { setNotifCount, setNotifCountSotrage } from '../../Redux/socket';
import { refresh } from '../../Redux/list';

let socketUtils = null;
export const openUtilsSocket = () => {
    console.log("TRY OPENING SOCKET:::::::::")
    socketUtils = io(`${API_SOKET}`, {
        extraHeaders: store.getState().auth.token
            ? {
                authorization: `Bearer ${store.getState().auth.token}`
            }
            : {},
    });

    socketUtils.on('connect', () => { console.log("CONNECTED TO SOCKET::::::::::::::::") });

    socketUtils.on("error", (error) => {
        console.log("CONNECTION ERROR WITH SOCKET::::::: ", error);
    });

    socketUtils.on('unread-notifications', data => {
        setNotifCountSotrage(data.count);
    });

    socketUtils.on('order status', data => {
        store.dispatch(refresh(['orderList']));
    });

    socketUtils.on('LogOut', data => {
        logoutFn();
    });
};

export const closeUtilsSocket = () => {
    if (socketUtils) {
        socketUtils.disconnect();
    }
}
