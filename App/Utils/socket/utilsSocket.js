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
        // revert to classic upgrade
        console.log("CONNECTION ERROR WITH SOCKET::::::: ", error);
        // console.log("CONNECTION ERROR WITH SOCKET::::::: ", error.req);
        // console.log("CONNECTION ERROR WITH SOCKET::::::: ", error.code);
        // console.log("CONNECTION ERROR WITH SOCKET::::::: ", error.context);
        // socketUtils.io.opts.transports = ["polling", "websocket"];
    });

    socketUtils.on('NewUser', data => {
        // store.dispatch(updateUser(data));
    });

    socketUtils.on('Company', data => {
        console.log("COMPANY::::::: ", data);
        // store.dispatch(setCompany(data.company ? data.company : data));
        // AsyncStorage.setItem('company', JSON.stringify(data.company ? data.company : data));
    });

    socketUtils.on('unread-notifications', data => {
        setNotifCountSotrage(data.count);
    });

    socketUtils.on('order status', data => {
        store.dispatch(refresh(['orderList']));
    });

    socketUtils.on('ChangeOrderStatus', data => {
        console.log('ChangeOrderStatus ChangeOrderStatus ', data);
        // store.dispatch(setOrder(data.order));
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
