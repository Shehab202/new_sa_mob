import AsyncStorage from "@react-native-community/async-storage";
import { createSlice } from "@reduxjs/toolkit";
import { getCompanyData, getPaymentMethodsApi, getUserInfo, logoutApi, removeBearerAuth, setBearerAuth, setNotifToken } from "../Utils/api";
import { store } from "./store";
import messaging from '@react-native-firebase/messaging';
import { clearCart, getCartData } from "./cart";
import { closeSocket, startSocket } from "../Utils/socket";
import { clearSocketState } from "./socket";
import { clearAddressesData, getAddressesData } from "./address";
import { refresh } from "./list";

const authReducer = createSlice({
    name: 'auth',
    initialState: {
        user: {},
        init: false,
        token: '',
        facebook: false,
        gmail: false,
        country: {},
        city: {},
        region: {},
        company: {},
        paymentMethods: [],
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
        setNotifCount: (state, action) => {
            state.notifCount = action.payload;
        },
        setCountry: (state, action) => {
            state.country = action.payload;
        },
        setCity: (state, action) => {
            state.city = action.payload;
        },
        setRegion: (state, action) => {
            state.region = action.payload;
        },
        setPaymentMethods: (state, action) => {
            state.paymentMethods = action.payload;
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
    GetCountry();
    getPaymentMethods();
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
        const resp = await getCompanyData();
        if (resp.data) {
            store.dispatch(setCompany(resp.data.data[0]));
            await AsyncStorage.setItem('company', JSON.stringify(resp.data.data[0]));
        } else {
            var company = await AsyncStorage.getItem('company');
            if (company) {
                store.dispatch(setCompany(JSON.parse(company)));
            }
        }
        if (user) {
            initFirebase(JSON.parse(token));
            store.dispatch(setUser({ user: JSON.parse(user), token: JSON.parse(token) }));
            startSocket();
            getCartData();
            getAddressesData();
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
    getAddressesData();
};

export const logoutFn = async () => {
    try {
        const deviceToken = await AsyncStorage.getItem('deviceToken');
        await AsyncStorage.removeItem('deviceToken');
        await AsyncStorage.removeItem('User');
        await AsyncStorage.removeItem('Token');
        await AsyncStorage.removeItem('TmpVerify');
        closeSocket();
        clearCart();
        clearAddressesData();
        store.dispatch(clearSocketState());
        logoutApi();
    } catch (error) { }
    store.dispatch(logout());
    removeBearerAuth();
    store.dispatch(refresh(['favList', 'homeList', 'searchList', 'subList']));
};

const initFirebase = async (token) => {
    setBearerAuth(token);
    store.dispatch(refresh(['favList', 'homeList', 'searchList', 'subList']));
    const fcmToken = await messaging().getToken();
    if (fcmToken) {
        store.dispatch(setFcmToken(fcmToken));
        AsyncStorage.setItem('deviceToken', fcmToken);
        setNotifToken(fcmToken);
    }
};

export const SetCountry = async (country, city, region) => {
    store.dispatch(setCountry(country));
    store.dispatch(setCity(city));
    store.dispatch(setRegion(region));
    await AsyncStorage.setItem('Country', JSON.stringify(country));
    await AsyncStorage.setItem('City', JSON.stringify(city));
    await AsyncStorage.setItem('Region', JSON.stringify(region));
    return;
};

export const GetCountry = async () => {
    const Country = await AsyncStorage.getItem('Country');
    let country = {};
    if (Country) {
        country = JSON.parse(Country);
    }
    const City = await AsyncStorage.getItem('City');
    let city = {};
    if (City) {
        city = JSON.parse(City);
    }
    const Region = await AsyncStorage.getItem('Region');
    let region = {};
    if (Region) {
        region = JSON.parse(Region);
    }
    store.dispatch(setCountry(country));
    store.dispatch(setCity(city));
    store.dispatch(setRegion(region));
    return;
};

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
        let response = await getPaymentMethodsApi({ active: true });
        if (response) {
            console.log("PAYMENT METHODS:::: ", response.data);
            store.dispatch(setPaymentMethods(response.data));
        }
    }
    catch (error) {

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


export const { setLoginSocial, initialized, setUser, updateUser, setFcmToken,
    setCompany, setCountry, setCity, setRegion, setPaymentMethods, setTmpVerify, logout } = authReducer.actions;
export default authReducer.reducer;
