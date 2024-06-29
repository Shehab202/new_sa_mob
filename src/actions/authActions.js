import {
  LOGIN_SUCCESS,
  LOGOUT,
  UPDATE_INFO,
  CLEAR_SOCKET,
  Set_Country,
  Company,
  VISITOR_TOkEN,
} from './types';
import { API_ENDPOINT } from '../configs';
import axios from 'axios';
import { Platform } from 'react-native';
import store from '../store';
import { utils, closeSocket } from './Socket/socket';
import AsyncStorage from '@react-native-community/async-storage';
import messaging from '@react-native-firebase/messaging';
import { clearCart, getCartData } from './cart';

const getLang = () => {
  return store.getState().lang.lang;
};

export const autoLogin = () => async (dispatch) => {
  const user = await AsyncStorage.getItem('User');
  const token = await AsyncStorage.getItem('Token');
  dispatch(GetCountry());
  //var company = await AsyncStorage.getItem('company');
  // if (company) {
  //   dispatch({type: Company, payload: JSON.parse(company)});
  // } else {
  try {
    const resp = await axios.get(`${API_ENDPOINT}/companies?removeLanguage=true`);
    if (resp.data) {
      dispatch({ type: Company, payload: resp.data.data[0] });
      await AsyncStorage.setItem('company', JSON.stringify(resp.data.data[0]));
    } else {
      var company = await AsyncStorage.getItem('company');
      if (company) {
        dispatch({ type: Company, payload: JSON.parse(company) });
      }
    }
  }
  catch (error) {
    
  }
  if (user) {
    initFirebase(token);
    dispatch({
      type: LOGIN_SUCCESS,
      payload: JSON.parse(user),
      token: JSON.parse(token),
    });
    dispatch(utils());
    dispatch(getCartData());
    axios
      .get(`${API_ENDPOINT}/store/vendor/get-info`)
      .then((response) => {
        dispatch({ type: UPDATE_INFO, payload: response.data.data });
        AsyncStorage.setItem('User', JSON.stringify(response.data.data));
      })
      .catch((error) => { });
    return true;
  }
  dispatch(utils());
  return false;
};

export const UserData = (data, remeber, update) => async (dispatch) => {
  if (update) {
    dispatch({ type: UPDATE_INFO, payload: data });
    await AsyncStorage.setItem('User', JSON.stringify(data));
    return;
  }
  dispatch({ type: LOGIN_SUCCESS, payload: data.user, token: data.token });
  dispatch(utils());
  if (remeber) {
    await AsyncStorage.setItem('User', JSON.stringify(data.user));
    await AsyncStorage.setItem('Token', JSON.stringify(data.token));
  }
  initFirebase(data.token);
};

export const VisitorData = (data) => async (dispatch) => {
  dispatch({ type: VISITOR_TOkEN, visitorToken: data.token });
  // await AsyncStorage.setItem('User', JSON.stringify(data.user));
  // await AsyncStorage.setItem('VisitorToken', JSON.stringify(data.token));
};

export const logout = () => async (dispatch, getState) => {
  try {
    const deviceToken = await AsyncStorage.getItem('deviceToken');
    await AsyncStorage.removeItem('deviceToken');
    await AsyncStorage.removeItem('User');
    await AsyncStorage.removeItem('Token');
    dispatch(closeSocket());
    dispatch(clearCart());
    dispatch({ type: CLEAR_SOCKET });
    axios.post(
      `${API_ENDPOINT}/logout`,
      { token: deviceToken },
      {
        headers: {
          Authorization: 'Bearer ' + getState().auth.token,
          'Content-Type': 'application/json',
          'Accept-Language': getLang(),
        },
      },
    );
  } catch (error) { }
  dispatch({ type: LOGOUT });
};

const initFirebase = async (token) => {
  const fcmToken = await messaging().getToken();
  if (fcmToken) {
    try {
      AsyncStorage.setItem('deviceToken', fcmToken);
      await axios.post(
        `${API_ENDPOINT}/addToken`,
        {
          token: fcmToken,
          type: Platform.OS === 'ios' ? 'ios' : 'android',
        },
        {
          headers: {
            Authorization: 'Bearer ' + token,
            'Content-Type': 'application/json',
          },
        },
      );
    } catch (error) { }
  }
};

export const getToken = async () => {
  const fcmToken = await messaging().getToken();
  if (fcmToken) {
    try {
      const data = {
        token: fcmToken,
        type: Platform.OS === 'ios' ? 'ios' : 'android',
      };
      return data;
    } catch (error) { }
  }
};

export const SetCountry = (country, city, region) => async (dispatch) => {
  dispatch({ type: Set_Country, country: country, city: city, region: region });
  await AsyncStorage.setItem('Country', JSON.stringify(country));
  await AsyncStorage.setItem('City', JSON.stringify(city));
  await AsyncStorage.setItem('Region', JSON.stringify(region));
  return;
};

export const GetCountry = () => async (dispatch) => {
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
  dispatch({ type: Set_Country, country: country, city: city, region: region });
  return;
};
