import { create } from 'apisauce';
import { API_ENDPOINT, API_ENDPOINT1 } from '../configs';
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

export const removeBearerAuth = () => {
    Api.deleteHeader('Authorization');
}

export const getCompanyDataApi = async () => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/company`);
        return response;
    }
    catch (error) {
        throw new Error(error);
    }
}

export const getHomeSliderApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/slider?type=MOBILE`, params);
        return response;
    }
    catch (error) {
        throw new Error(error);
    }
}

export const setNotifToken = async (fcmToken) => {
    try {
        let response = await Api.put(`${API_ENDPOINT1}/auth/add-token`, { token: fcmToken, type: Platform.OS === 'ios' ? 'ios' : 'android' });
        console.log("RESPONSE FCM TOKEN:::: ", response);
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

export const forgetPasswordByPhoneApi = async (data) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/auth/forgot-password`, data);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const confirmCodeApi = async (data) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/auth/verify-signup`, data);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const confirmCodeUpdatePhoneApi = async (data, session) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/auth/update-phone`, data,
            session ? {
                headers: {
                    Authorization: `Bearer ${session}`,
                }
            } : {});
        // console.log("RESPONSE::: ", response);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const verifyPhonePasswordApi = async (data) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/auth/verify-password`, data);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const confirmChangeApi = async (data) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/auth/reset-password`, data);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const verifyPhoneApi = async (data) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/auth/signup-otp`, data);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const signupApi = async (data) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/auth/signup`, data);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const confirmPhoneCodeApi = async (data) => {
    try {
        let response = await Api.put(`${API_ENDPOINT}/confirmPhoneCode`, data);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const verifyPhoneFromProfileApi = async (data) => {
    try {
        let response = await Api.post(`${API_ENDPOINT}/verifyPhoneFromProfile`, data);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const loginApi = async (data) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/auth/signin`, data);
        return response;
    }
    catch (error) {
        throw new Error(error);
    }
}

export const loginSocialApi = async (data) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/auth/social-auth`, data);
        return response;
    }
    catch (error) {
        throw new Error(error);
    }
}

export const getProductsApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/cars`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getNotifApi = async (page = 1) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/notifications/my-notifications`, { page: page });
        if (response.ok) {
            return { data: response.data, pageCount: response.data.pageCount };
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const markAsReadApi = async () => {
    try {
        let response = await Api.put(`${API_ENDPOINT1}/notifications/mark-all-as-read`);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getBranchesApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/branches`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const contactUsApi = async (params) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/contacts`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const contactUsApiNoToken = async (params) => {
    try {
        let response = await Api.post(`${API_ENDPOINT}/contactUs/withoutToken`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getCarBrandsApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/brands`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getProductDetailsApi = async (id, params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/cars/${id}`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getAddressesListApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/addresses`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const createAddressApi = async (params) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/addresses`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const updateAddressApi = async (id, params) => {
    try {
        let response = await Api.put(`${API_ENDPOINT1}/addresses/${id}`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const deleteAddressApi = async (id) => {
    try {
        let response = await Api.delete(`${API_ENDPOINT1}/addresses/${id}`);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getCountryListApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT}/country`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getCityListApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT}/city`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getSubscriptionsApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/cars/follow-offers`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const deleteSubscriptionApi = async (id) => {
    try {
        let response = await Api.delete(`${API_ENDPOINT1}/cars/${id}/unfollow-offers`);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const addSubscriptionApi = async (id, params) => {
    try {
        let response = await Api.put(`${API_ENDPOINT1}/cars/${id}/follow-offers`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getCarOffersApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/car-offers`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const deleteCarOffersApi = async (id) => {
    try {
        let response = await Api.delete(`${API_ENDPOINT1}/car-offers/${id}`);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const addCarOffersApi = async (params) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/car-offers`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getPaymentMethodsApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/payment-methods`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getInstallmentMethodsApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/installment-methods`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const changePasswordApi = async (data) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/auth/update-password`, data);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const updateProfileApi = async (data, session) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/auth/update-profile`, data, session ? {
            headers: {
                Authorization: `Bearer ${session}`
            }
        } : {});
        console.log("RESPONSE::: ", response);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getFavoriteApi = async (id, data) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/cars/favorites`, data);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const addFavoriteApi = async (id, data) => {
    try {
        let response = await Api.put(`${API_ENDPOINT1}/cars/${id}/add-favorite`, data);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const removeFavoriteApi = async (id, data) => {
    try {
        let response = await Api.delete(`${API_ENDPOINT1}/cars/${id}/remove-favorite`, data);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getCategoriesApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/categories`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getSpecialListApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/car-tags`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getAppFeaturesApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/features`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getAppServicesApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/app-services`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getAppFAQCatsApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/faq-categories`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getAppFAQApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/faq`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getCarForCartApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/cart/prepare`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const createCarOrderApi = async (data) => {
    try {
        let formData = new FormData();
        Object.keys(data).map(key => {
            formData.append(`${key}`, key === 'documents' ? data[key] : JSON.stringify(data[key]));
        });
        console.log("FORM DATA:::: ", formData);
        let response = await Api.post(`${API_ENDPOINT1}/car-orders`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }, transformRequest: (data, headers) => {
                return formData;
            }
        });
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getCarOrdersApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/car-orders`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getCarOrderDetailApi = async (id) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/car-orders/${id}`);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const createCarRequestApi = async (formData) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/car-requests`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }, transformRequest: (data, header) => {
                return formData;
            }
        });
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getCarRequestsApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/car-requests`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const deleteCarRequestApi = async (id, body) => {
    try {
        let response = await Api.put(`${API_ENDPOINT1}/car-requests/${id}/cancel`, body);
        console.log("RESPONSE::: ", response);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const markAsViewedApi = async (id) => {
    try {
        let response = await Api.put(`${API_ENDPOINT1}/cars/${id}/mark-as-seen`);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const deleteAccountApi = async (data) => {
    try {
        let response = await Api.delete(`${API_ENDPOINT1}/auth/delete-my-account`, data, { data: data });
        // console.log("DELETE RESPONSE:::: ", response);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getDeleteReasonsApi = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/delete-reasons`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const addCarToCartApi = async (params) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/cart`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const clearCarFromCartApi = async () => {
    try {
        let response = await Api.delete(`${API_ENDPOINT1}/cart`);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const deleteMyNotifApi = async (id) => {
    try {
        let response = await Api.delete(`${API_ENDPOINT1}/notifications/my-notifications/${id}`);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getAdCategories = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/ad-categories`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getAdsOfCategory = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/ads`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const getServiceCategories = async (params) => {
    try {
        let response = await Api.get(`${API_ENDPOINT1}/service-categories`, params);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}

export const createServiceRequestApi = async (data) => {
    try {
        let response = await Api.post(`${API_ENDPOINT1}/service-orders`, data);
        if (response.ok) {
            return response.data;
        }
        throw response.data;
    }
    catch (error) {
        throw error;
    }
}