import { LOADING_SLIDER, LOADING_SLIDER_CATEGORY, SET_SLIDER, SET_SLIDER_CATEGORY } from './types';
import { API_ENDPOINT } from '../configs';
import axios from 'axios';
import store from '../store';

export const getSliderCatrgory = () => async dispatch => {
  dispatch({ type: LOADING_SLIDER_CATEGORY, payload: true, error: false });
  axios
    .get(`${API_ENDPOINT}/images?type=HOME_IMAGES`)
    .then(res => {
      dispatch({ type: SET_SLIDER_CATEGORY, payload: res.data.data[0].category.slider });
    })
    .catch((error) => {
      dispatch({ type: LOADING_SLIDER_CATEGORY, payload: false, error: true });
    });
};


export const getSlider = flag => async dispatch => {
  dispatch({ type: LOADING_SLIDER, payload: true, error: false });
  // if (!store.getState().auth.country.id) {
  axios
    .get(`${API_ENDPOINT}/images?type=HOME_IMAGES`)
    .then(res => {
      dispatch({ type: SET_SLIDER, payload: res.data.data });
    })
    .catch(error => {
      dispatch({ type: LOADING_SLIDER, payload: false, error: true });
    });
  return;
  // }
  axios
    .get(
      `${API_ENDPOINT}/images?type=HOME_SLIDER&branch=${store.getState().auth.country.id
      }`,
    )
    .then(res => {
      dispatch({ type: SET_SLIDER, payload: res.data.data });
    })
    .catch(error => {
      dispatch({ type: LOADING_SLIDER, payload: false, error: true });
    });
};
