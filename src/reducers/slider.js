import { LOADING_SLIDER, LOADING_SLIDER_CATEGORY, SET_SLIDER, SET_SLIDER_CATEGORY } from '../actions/types';

const initialState = {
  loading: false,
  error: false,
  sliderData: [],
  loadingCategory: false,
  errorCategory: false,
  sliderDataCategory: [],
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case LOADING_SLIDER:
      return {
        ...state,
        loading: action.payload,
        error: action.error,
        sliderData: [],
      };

    case SET_SLIDER:
      return {
        ...state,
        loading: false,
        error: false,
        sliderData: action.payload,
      };

    case LOADING_SLIDER_CATEGORY:
      return {
        ...state,
        loadingCategory: action.payload,
        errorCategory: action.error,
        sliderDataCategory: [],
      };

    case SET_SLIDER_CATEGORY:
      return {
        ...state,
        loadingCategory: false,
        errorCategory: false,
        sliderDataCategory: action.payload,
      };
    default:
      return state;
  }
};

export default reducer;
