import { createAction, createSlice } from "@reduxjs/toolkit";
import { getHomeSliderApi } from "../Utils/api";
import { store } from "./store";

const sliderReducer = createSlice({
    name: 'slider',
    initialState: {
        loading: false,
        error: false,
        sliderData: [],
        loadingCategory: false,
        errorCategory: false,
        sliderDataCategory: [],
    },
    reducers: {
        setLoadingSlider: (state, action) => {
            state.loading = action.payload.laoding;
            state.error = action.payload.error;
            state.sliderData = [];
        },
        setSlider: (state, action) => {
            state.loading = false;
            state.error = false;
            state.sliderData = action.payload;
        },
        setLoadingSliderCategory: (state, action) => {
            state.loadingCategory = action.payload.loadingCategory;
            state.errorCategory = action.payload.errorCategory;
            state.sliderDataCategory = [];
        },
        setSliderCategory: (state, action) => {
            state.loadingCategory = false;
            state.errorCategory = false;
            state.sliderDataCategory = action.payload;
        },
    }
});

export const getSliderCatrgory = async () => {
    store.dispatch(setLoadingSliderCategory({ loadingCategory: true, errorCategory: false }));
    try {
        let res = await getHomeSliderApi();
        if (res && res.data) {
            store.dispatch(setSliderCategory(res.data.data[0].category.slider));
            return;
        }
        store.dispatch(setLoadingSliderCategory({ loadingCategory: false, errorCategory: true }));
        return;
    }
    catch (error) {
        store.dispatch(setLoadingSliderCategory({ loadingCategory: false, errorCategory: true }));
        return;
    }
};


export const getSlider = async flag => {
    store.dispatch(setLoadingSlider({ loading: true, error: false }));
    try {
        let res = await getHomeSliderApi();
        if (res && res.data) {
            store.dispatch(setSlider(res.data.data));
            return true;
        }
        store.dispatch(setLoadingSlider({ loading: false, error: true }));
        return false;
    }
    catch (error) {
        store.dispatch(setLoadingSlider({ loading: false, error: true }));
        return false;
    }
};

export const { setLoadingSlider, setSlider, setLoadingSliderCategory, setSliderCategory } = sliderReducer.actions;
export default sliderReducer.reducer;