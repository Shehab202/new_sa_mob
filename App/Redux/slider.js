import { createAction, createSlice } from "@reduxjs/toolkit";
import { getAdCategories, getAdsOfCategory, getAppFeaturesApi, getHomeSliderApi } from "../Utils/api";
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
        adsCategory: [],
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
        setAdsCategories: (state, action) => {
            state.adsCategory = action.payload;
        }
    }
});

export const getSliderBenefits = async () => {
    store.dispatch(setLoadingSliderBenefits({ loadingSliderBenefits: true, errorSliderBenefits: false }));
    try {
        let res = await getAppFeaturesApi({ type: "SALE", active: true });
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
        let res = await getHomeSliderApi({ active: true });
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

export const getAdsCategories = async () => {
    try {
        let adsCategoriesResponse = await getAdCategories({ limit: 100, active: true });
        let adsResponse = await getAdsOfCategory({ limit: 200, active: true });
        console.log("ADS CATEGORIES::: ", adsCategoriesResponse.data);
        console.log("ADS RESPONSE::: ", adsResponse.data);
        let adsCategories = [...adsCategoriesResponse.data];
        adsResponse.data.map((item, index) => {
            let _index = adsCategories.findIndex(x => x.id === item.category);
            if (_index !== -1) {
                adsCategories[_index].ads ? adsCategories[_index].ads.push(item) : adsCategories[_index] = { ...adsCategories[_index], ads: [item] };
            }
        });
        console.log("ADS CATEGORIES AFTERRR::::: ", adsCategories);
        store.dispatch(setAdsCategories(adsCategories));
    }
    catch (error) {

    }
}

export const { setLoadingSlider, setSlider, setLoadingSliderBenefits, setSliderBenefits, setAdsCategories } = sliderReducer.actions;
export default sliderReducer.reducer;