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
    },
    reducers: {
        setIsConnected: (state, action) => {
            state.isConnected = action.payload;
        },
        setVersion: (state, action) => {
          state.version = action.payload;
        }
    }
});

export const initInternetConnection = async () => {
  NetInfo.addEventListener(state => {
    console.log("state.isConnected", state.isConnected)
    if (state.isConnected && !store.getState().network.isConnected) {
      reinitializeIfGotConnection();
    }
    store.dispatch(setIsConnected(state.isConnected));
  });
}

export const isOldVersion = async () => {
  try {
    let response = await VersionCheck.needUpdate();
    console.log("NEEDED::: ", response);
    store.dispatch(setVersion(response.currentVersion));
    return response.isNeeded;
  }
  catch (error) {
    return false;
  }
}

export const { setIsConnected, setVersion } = networkReducer.actions;
export default networkReducer.reducer;