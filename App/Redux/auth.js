import { Platform } from 'react-native';
import AsyncStorage from "@react-native-community/async-storage";
import { createSlice } from "@reduxjs/toolkit";
import { getCompanyDataApi, getInstallmentMethodsApi, getPaymentMethodsApi, getUserInfo, logoutApi, removeBearerAuth, setBearerAuth, setNotifToken } from "../Utils/api";
import { store } from "./store";
import messaging from '@react-native-firebase/messaging';
import { clearCart, getCartData } from "./cart";
import { closeSocket, startSocket } from "../Utils/socket";
import { clearSocketState, getNotifCount } from "./socket";
import { clearAddressesData, getAddressesData } from "./address";
import { refresh } from "./list";
import { getSlider, getSliderBenefits } from "./slider";
import notifee from "@notifee/react-native";
import { registerForegroundAndBackgroundEvents } from "../Utils/handleNotification";

const authReducer = createSlice({
    name: 'auth',
    initialState: {
        user: {},
        init: false,
        token: '',
        facebook: false,
        gmail: false,
        company: {},
        paymentMethods: [],
        installmentMethods: [],
        tmpVerify: {},
    },
    reducers: {
        setLoginSocial: (state, action) => {
            state.facebook = action.payload.facebook;
            state.gmail = action.payload.gmail;
        },
        initialized: (state, action = { payload: true }) => {
            state.init = action.payload;
        },
        setUser: (state, action) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
        },
        updateUser: (state, action) => {
            state.user = action.payload.user;
        },
        setCompany: (state, action) => {
            state.company = action.payload;
        },
        setFcmToken: (state, action) => {
            state.fcmToken = action.payload;
        },
        setPaymentMethods: (state, action) => {
            state.paymentMethods = action.payload;
        },
        setInstallmentMethods: (state, action) => {
            state.installmentMethods = action.payload;
        },
        setTmpVerify: (state, action) => {
            state.tmpVerify = action.payload;
        },
        logout: state => {
            state.user = {};
            state.token = null;
            state.tmpVerify = {};
        }
    }
});

export const autoLogin = async () => {
    try {
        const tmpVerify = await AsyncStorage.getItem('TmpVerify');
        const user = await AsyncStorage.getItem('User');
        const token = await AsyncStorage.getItem('Token');
        let init = await AsyncStorage.getItem('initialized');
        // console.log("USER STORAGE:::::: ", JSON.parse(user));
        // console.log("TOKEN STORAGE:::::: ", JSON.parse(token));
        if (tmpVerify) {
            console.log("TMP VERIFY:::: ", JSON.parse(tmpVerify));
            store.dispatch(setTmpVerify(JSON.parse(tmpVerify)));
        }
        store.dispatch(initialized(init ? JSON.parse(init) : false));
        getCompanyData();
        if (user) {
            initFirebase(JSON.parse(token));
            store.dispatch(setUser({ user: JSON.parse(user), token: JSON.parse(token) }));
            startSocket();
            getCartData();
            getAddressesData();
            getNotifCount();
            try {
                // let userRes = await getUserInfo();
                // console.log("USER RES::::: ", userRes);
                // store.dispatch(updateUser({ user: userRes.data.data }));
                // AsyncStorage.setItem('User', JSON.stringify(userRes.data.data));
            }
            catch (error) {

            }
            return true;
        }
        return false;
    }
    catch (error) {
        console.log("ERROR::::: ", error)
    }
};

export const UserData = async (data, remeber, update) => {
    if (update) {
        store.dispatch(updateUser({ user: data }));
        await AsyncStorage.setItem('User', JSON.stringify(data));
        return;
    }
    store.dispatch(setUser({ user: data.user, token: data.session.id }));
    startSocket();
    if (remeber) {
        await AsyncStorage.setItem('User', JSON.stringify(data.user));
        await AsyncStorage.setItem('Token', JSON.stringify(data.session.id));
    }
    initFirebase(data.session.id);
    getNotifCount();
    getAddressesData();
    getCartData();
};

export const getCompanyData = async () => {
    try {
        const resp = await getCompanyDataApi();
        console.log("COMPANY::::: ", resp);
        if (resp.data) {
            store.dispatch(setCompany(resp.data.data));
            await AsyncStorage.setItem('company', JSON.stringify(resp.data.data));
        } else {
            var company = await AsyncStorage.getItem('company');
            if (company) {
                store.dispatch(setCompany(JSON.parse(company)));
            }
        }
    }
    catch (error) {
        console.log("ERROR COMPANY::::: ", error)
    }
}

export const logoutFn = async () => {
    try {
        closeSocket();
        clearCart();
        clearAddressesData();
        store.dispatch(clearSocketState());
        logoutApi();
        store.dispatch(logout());
        const deviceToken = await AsyncStorage.getItem('deviceToken');
        await AsyncStorage.removeItem('deviceToken');
        await AsyncStorage.removeItem('User');
        await AsyncStorage.removeItem('Token');
        await AsyncStorage.removeItem('TmpVerify');
    } catch (error) { }
    removeBearerAuth();
    store.dispatch(refresh(['favList', 'homeList', 'searchList', 'subList']));
};

const initFirebase = async (token) => {
    setBearerAuth(token);
    store.dispatch(refresh(['favList', 'homeList', 'searchList', 'subList']));
    await setUpNotification();
    const fcmToken = await messaging().getToken();
    console.log("FCM TOKEN::: ", fcmToken);
    if (fcmToken) {
        store.dispatch(setFcmToken(fcmToken));
        AsyncStorage.setItem('deviceToken', fcmToken);
        setNotifToken(fcmToken);
    }
};

export const setUpNotification = async () => {
    await notifee.requestPermission();
    await messaging().requestPermission();
    await messaging().registerDeviceForRemoteMessages();
    registerForegroundAndBackgroundEvents();
}

export const setInitialized = async () => {
    try {
        await AsyncStorage.setItem('initialized', JSON.stringify(true));
        store.dispatch(initialized());
    }
    catch (error) {

    }
}

export const getPaymentMethods = async () => {
    try {
        let response = await getPaymentMethodsApi({ active: true, limit: 20 });
        if (response) {
            console.log("PAYMENT METHODS:::: ", response.data);
            let _response = [...response.data];
            let _index = _response.findIndex(item => (item.name.includes('pple') || item.name.includes('ابل') || item.name.includes('أبل')) && Platform.OS === 'android');
            if (_index !== -1) {
                _response.splice(_index, 1);
            }
            console.log("PAYMENT METHODS AFTER::: ", _response);
            store.dispatch(setPaymentMethods(_response));
            return true;
        }
        return false;
    }
    catch (error) {
        return false;
    }
}

export const getInstallmentMethods = async () => {
    try {
        let response = await getInstallmentMethodsApi({ active: true, limit: 20 });
        if (response) {
            console.log("INSTALLMENT METHODS:::: ", response.data);
            store.dispatch(setInstallmentMethods(response.data));
            return true;
        }
        return false;
    }
    catch (error) {
        return false;
    }
}

export const setTmpVerifyStorage = async (tmpVerify, remove = false) => {
    try {
        store.dispatch(setTmpVerify(tmpVerify));
        if (remove) {
            await AsyncStorage.removeItem('TmpVerify');
            return;
        }
        await AsyncStorage.setItem('TmpVerify', JSON.stringify(tmpVerify));
    }
    catch (error) {

    }
}

export const reinitializeIfGotConnection = async () => {
    getSlider(); getSliderBenefits(); getPaymentMethods(); getInstallmentMethods();
    getCompanyData(); startSocket();
    if (store.getState().auth.token) {
        initFirebase(store.getState().auth.token); startSocket(); getAddressesData(); getCartData();
    }
}

export const { setLoginSocial, initialized, setUser, updateUser, setFcmToken,
    setCompany, setPaymentMethods, setInstallmentMethods, setTmpVerify, logout } = authReducer.actions;
export default authReducer.reducer;
