import { LOADING_SLIDER, LOADING_SLIDER_CATEGORY, SET_SLIDER, SET_SLIDER_CATEGORY } from './types';
import { API_ENDPOINT } from '../configs';
import axios from 'axios';
import store from '../store';

export const getSliderCatrgory = () => async dispatch => {
  dispatch({ type: LOADING_SLIDER_CATEGORY, payload: true, error: false });
  try {
    let res = await axios.get(`${API_ENDPOINT}/images?type=HOME_IMAGES`);
    if (res && res.data) {
      dispatch({ type: SET_SLIDER_CATEGORY, payload: res.data.data[0].category.slider });
      return;
    }
    dispatch({ type: LOADING_SLIDER_CATEGORY, payload: false, error: true });
    return;
  }
  catch (error) {
    dispatch({ type: LOADING_SLIDER_CATEGORY, payload: false, error: true });
    return;
  }
};


export const getSlider = flag => async dispatch => {
  dispatch({ type: LOADING_SLIDER, payload: true, error: false });
  try {
    let res = await axios.get(`${API_ENDPOINT}/images?type=HOME_IMAGES`);
    if (res && res.data) {
      dispatch({ type: SET_SLIDER, payload: res.data.data });
      return;
    }
    dispatch({ type: LOADING_SLIDER, payload: false, error: true });
    return;
  }
  catch (error) {
    dispatch({ type: LOADING_SLIDER, payload: false, error: true });
    return;
  }
};
