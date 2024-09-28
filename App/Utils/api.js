import { create } from 'apisauce';
import { API_ENDPOINT } from '../configs';
import { Platform } from 'react-native';


export const Api = create({
    baseURL: '',
});

export const setLangHeader = (lang) => {
    Api.setHeader('Accept-Language', lang);
}

export const setBearerAuth = (token) => {
    Api.setHeader('Authorization', `Bearer ${token}`);
}

export const getCompanyData = async () => {
    try {
        let response = await Api.get(`${API_ENDPOINT}/companies?removeLanguage=true`);
        return response;
    }
    catch (error) {
        throw new Error(error);
    }
}

export const getHomeSliderApi = async () => {
    try {
        let response = await Api.get(`${API_ENDPOINT}/images?type=HOME_IMAGES`);
        return response;
    }
    catch (error) {
        throw new Error(error);
    }
}

export const setNotifToken = async (fcmToken) => {
    try {
        let response = await Api.post(`${API_ENDPOINT}/addToken`, { token: fcmToken, type: Platform.OS === 'ios' ? 'ios' : 'android' });
        return response;
    } catch (error) {
        throw new Error(error);
    }
}

export const logoutApi = async (token) => {
    try {
        let response = await Api.post(`${API_ENDPOINT}/logout`, { token: token });
        return response;
    } catch (error) {
        throw new Error(error);
    }
}

export const getUserInfo = async () => {
    try {
        let response = await Api.get(`${API_ENDPOINT}/store/vendor/get-info`);
        return response;
    } catch (error) {
        throw new Error(error);
    }
}

export const changeProfileInfoApi = async (values) => {
    try {
        let response = await Api.put(`${API_ENDPOINT}/user/updateInfo`, values);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getChatApi = async (page = 1) => {
    try {
        let response = await Api.get(`${API_ENDPOINT}/chat?page=${page}`);
        return response;
    } catch (error) {
        throw new Error(error);
    }
}

export const sendMessageApi = async (data) => {
    try {
        let response = await Api.post(`${API_ENDPOINT}/chat`, data);
        return response;
    } catch (error) {
        throw new Error(error);
    }
}