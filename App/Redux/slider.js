import { createAction, createSlice } from "@reduxjs/toolkit";
import { getAppFeaturesApi, getHomeSliderApi } from "../Utils/api";
import { store } from "./store";

const sliderReducer = createSlice({
    name: 'slider',
    initialState: {
        loading: false,
        error: false,
        sliderData: [],
        loadingSliderBenefits: false,
        errorSliderBenefits: false,
        sliderBenefits: [],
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
        setLoadingSliderBenefits: (state, action) => {
            state.loadingSliderBenefits = action.payload.loadingSliderBenefits;
            state.errorSliderBenefits = action.payload.errorSliderBenefits;
            state.sliderBenefits = [];
        },
        setSliderBenefits: (state, action) => {
            state.loadingSliderBenefits = false;
            state.errorSliderBenefits = false;
            state.sliderBenefits = action.payload;
        },
    }
});

export const getSliderBenefits = async () => {
    store.dispatch(setLoadingSliderBenefits({ loadingSliderBenefits: true, errorSliderBenefits: false }));
    try {
        let res = await getAppFeaturesApi({ type: "SALE" });
        if (res && res.data) {
            store.dispatch(setSliderBenefits(res.data));
            return;
        }
        store.dispatch(setLoadingSliderBenefits({ loadingSliderBenefits: false, errorSliderBenefits: true }));
        return;
    }
    catch (error) {
        store.dispatch(setLoadingSliderBenefits({ loadingSliderBenefits: false, errorSliderBenefits: true }));
        return;
    }
};


export const getSlider = async flag => {
    store.dispatch(setLoadingSlider({ loading: true, error: false }));
    try {
        let res = await getHomeSliderApi();
        console.log("SLIDER HOME:::: ", res.data);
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

export const { setLoadingSlider, setSlider, setLoadingSliderBenefits, setSliderBenefits } = sliderReducer.actions;
export default sliderReducer.reducer;