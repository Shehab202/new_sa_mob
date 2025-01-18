import io from 'socket.io-client';
import { Platform } from 'react-native';
import { API_SOKET } from '../../configs';
import { logoutFn } from '../../Redux/auth';
import AsyncStorage from '@react-native-community/async-storage';
import VersionCheck from 'react-native-version-check';
import { store } from '../../Redux/store';
import { setCompany, updateUser } from '../../Redux/auth';
import { setNotifCount, setOrder } from '../../Redux/socket';

let socketUtils = null;
export const openUtilsSocket = () => {
    socketUtils = io(`${API_SOKET}/utils`, {
        query: store.getState().auth.token
            ? {
                id: store.getState().auth.user.id,
                version: VersionCheck.getCurrentVersion(),
                versionType: Platform.OS === 'ios' ? 'ios' : 'android',
            }
            : {},
    });

    socketUtils.on('connect', () => { console.log("*********************************************") });

    socketUtils.on('NewUser', data => {
        // store.dispatch(updateUser(data));
    });

    socketUtils.on('Company', data => {
        console.log("COMPANY::::::: ", data);
        // store.dispatch(setCompany(data.company ? data.company : data));
        // AsyncStorage.setItem('company', JSON.stringify(data.company ? data.company : data));
    });

    socketUtils.on('NotificationsCount', data => {
        // store.dispatch(setNotifCount(data.count));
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
