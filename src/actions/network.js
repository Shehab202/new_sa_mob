// import { NetInfo } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import VersionCheck from 'react-native-version-check';

import { SET_INTERNET_CONNECTION, NAVIGATION_STOP } from './types';

export async function initInternetConnection(dispatch) {
  NetInfo.addEventListener(state => {
    console.log("state.isConnected", state.isConnected)
    dispatch({ type: SET_INTERNET_CONNECTION, payload: state.isConnected });
  });
}

export const NavigationStop = flag => async dispatch => {
  dispatch({ type: NAVIGATION_STOP, payload: flag });
};

export const isOldVersion = async () => {
  try {
    let response = await VersionCheck.needUpdate();
    console.log("NEEDED::: ", response);
    return response.isNeeded;
  }
  catch (error) {
    return false;
  }
}