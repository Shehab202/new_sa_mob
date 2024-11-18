import AsyncStorage from '@react-native-community/async-storage';
import { createSlice } from "@reduxjs/toolkit";
import { getAddressesListApi } from '../Utils/api';
import { store } from "./store";

const addressReducer = createSlice({
  name: "address",
  initialState: {
    addresses: [],
  },
  reducers: {
    setAddresses: (state, action) => {
      state.addresses = action.payload;
    },
    setClearAddresses: (state, action) => {
      state.addresses = [];
    }
  }
});

export const getAddressesData = async () => {
  try {
    let addressesData = await getAddressesListApi({ user: store.getState().auth.user.id });
    store.dispatch(setAddresses(addressesData.data));
  }
  catch (error) {
    console.log("ERROR GET ADDRESS::::: ", error);
  }
}

export const clearAddressesData = async () => {
  store.dispatch(setClearAddresses());
}

export const { setAddresses, setClearAddresses } = addressReducer.actions;
export default addressReducer.reducer;