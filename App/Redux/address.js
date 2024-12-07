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
    appendAddress: (state, action) => {
      state.addresses = [action.payload, ...state.addresses];
    },
    setClearAddresses: (state, action) => {
      state.addresses = [];
    }
  }
});

export const getAddressesData = async () => {
  try {
    let addressesData = await getAddressesListApi({ limit: 100 });
    console.log("ADDRESSES:::: ", addressesData.data);
    store.dispatch(setAddresses(addressesData.data));
  }
  catch (error) {
    console.log("ERROR GET ADDRESS::::: ", error);
  }
}

export const updateAddressStorage = async (id, data) => {
  let _addresses = [...store.getState().address.addresses];
  let index = _addresses.findIndex(x => x.id === id);
  if (index !== -1) {
    _addresses[index] = data;
    store.dispatch(setAddresses(_addresses));
  }
  return;
}

export const deleteAddressStorage = async (id) => {
  let _addresses = [...store.getState().address.addresses];
  let index = _addresses.findIndex(x => x.id === id);
  if (index !== -1) {
    _addresses.splice(index, 1);
    store.dispatch(setAddresses(_addresses));
  }
  return;
}

export const clearAddressesData = async () => {
  store.dispatch(setClearAddresses());
}

export const { setAddresses, appendAddress, setClearAddresses } = addressReducer.actions;
export default addressReducer.reducer;