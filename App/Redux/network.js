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
  NetInfo.addEventListener(state => {
    console.log("state.isConnected", state)
    if (typeof state.isConnected !== 'boolean' || typeof state.isInternetReachable !== 'boolean') {
      store.dispatch(setIsConnected(true));
      return;
    }
    if (state.isConnected && !store.getState().network.isConnected) {
      reinitializeIfGotConnection();
    }
    store.dispatch(setIsConnected(state.isConnected));
  });
}

export const updateInternetConnection = async (state) => {
  console.log("state.isConnected", state)
  if (typeof state.isConnected !== 'boolean' || typeof state.isInternetReachable !== 'boolean') {
    store.dispatch(setIsConnected(true));
    return;
  }
  if (state.isConnected && !store.getState().network.isConnected) {
    reinitializeIfGotConnection();
  }
  store.dispatch(setIsConnected(state.isConnected));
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

export const { setIsConnected, setVersion, setOldVersion } = networkReducer.actions;
export default networkReducer.reducer;