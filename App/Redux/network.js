import { createAction, createSlice } from "@reduxjs/toolkit";
import { store } from "./store";
import NetInfo from '@react-native-community/netinfo';
import VersionCheck from 'react-native-version-check';
import { reinitializeIfGotConnection } from "./auth";

const networkReducer = createSlice({
  name: 'network',
  initialState: {
    isConnected: true,
    version: '',
    oldVersion: false,
  },
  reducers: {
    setIsConnected: (state, action) => {
      state.isConnected = action.payload;
    },
    setVersion: (state, action) => {
      state.version = action.payload;
    },
    setOldVersion: (state, action) => {
      state.oldVersion = action.payload;
    }
  }
});

export const initInternetConnection = async () => {
  NetInfo.addEventListener(async state => {
    try {
      console.log("state.isConnected", state)
      if (typeof state.isConnected !== 'boolean' || typeof state.isInternetReachable !== 'boolean') {
        let isConnected = await recheckInternetConnection();
        store.dispatch(isConnected);
        return;
      }
      if (state.isConnected && !store.getState().network.isConnected) {
        reinitializeIfGotConnection();
        return;
      }
      if (!state.isConnected) {
        let isConnected = await recheckInternetConnection();
        store.dispatch(isConnected);
        return;
      }
      store.dispatch(setIsConnected(state.isConnected));
    }
    catch (error) {
      console.log("ERROR FETCHING INTERNET STATUS::::: ");
    }
  });
}

export const isOldVersion = async () => {
  try {
    let response = await VersionCheck.needUpdate();
    console.log("NEEDED::: ", response);
    store.dispatch(setVersion(response.currentVersion));
    store.dispatch(setOldVersion(response.isNeeded));
    return response.isNeeded;
  }
  catch (error) {
    return false;
  }
}

export const recheckInternetConnection = async () => {
  try {
    const response = await fetch('https://clients3.google.com/generate_204');
    return response.status === 204;
  }
  catch (error) {
    return false;
  }
}

export const { setIsConnected, setVersion, setOldVersion } = networkReducer.actions;
export default networkReducer.reducer;