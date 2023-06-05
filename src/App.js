import { Navigation } from 'react-native-navigation';
import axios from 'axios';
import store from './store';
import registerScreens from './screens';
import { Navigation as nv } from './ui';
import { initInternetConnection, isOldVersion } from './actions/network';
import { initLang, existLang } from './actions/lang';
import { autoLogin } from './actions/authActions';
import SplashScreen from 'react-native-splash-screen';
import { getSlider, getSliderCatrgory } from './actions/slider';
import { AppState, Platform } from 'react-native';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import { getCartData } from './actions/cart';
import appsFlyer from 'react-native-appsflyer';

const _handleAppStateChange = (nextAppState) => {
  console.log(' nextAppState ', nextAppState);
  if (nextAppState === 'active') {
    if (Platform.OS === 'ios')
      PushNotificationIOS.setApplicationIconBadgeNumber(0);
  }
};

const initializeAppFlyer = () => {
  appsFlyer.initSdk(
    {
      devKey: 'h229hQJKqndqBwaic2S9uN',
      isDebug: __DEV__ ? true : false, // set to true if you want to see data in the logs 
      appId: '1626728467', // iOS app id
    },
    (result) => {
      console.log("APPFLYER CONNECTED:::: ", result);
    },
    (error) => {
      console.error("APPFLYER ERROR::: ", error);
    }
  );
}

export const startApp = () => {
  registerScreens();
  SplashScreen.hide();

  AppState.addEventListener('change', _handleAppStateChange);
  axios.interceptors.request.use(
    (config) => {
      const { token } = store.getState().auth;
      const { lang } = store.getState().lang;
      return {
        ...config,
        headers: {
          ...config.headers,
          'Accept-Language': lang,
          Authorization: token
            ? `Bearer ${token}`
            : config.headers.Authorization,
        },
      };
    },

    (error) => {
      Promise.reject(error);
    },
  );

  Navigation.events().registerAppLaunchedListener(async () => {
    nv.setNavigationDefaultOptions();
    const exist = await existLang()(store.dispatch);
    // startComponentDidAppearListener(store.getState().lang.rtl);
    initInternetConnection(store.dispatch);
    await initLang('ar', true)(store.dispatch);
    let needed = await isOldVersion();
    if (needed) {
      nv.init('MAIN_STACK', {
        rtl: store.getState().lang.rtl,
        name: 'NeedUpdate',
      });
      return;
    }
    await autoLogin()(store.dispatch, store.getState);
    await getCartData()(store.dispatch, store.getState);
    await getSlider()(store.dispatch);
    await getSliderCatrgory()(store.dispatch);

    initializeAppFlyer();

    if (!store.getState().company.company.hideBranchesPage) {
      store.getState().lang.rtl
        ? nv.navigateToHomeAr(store.getState().lang.rtl)
        : nv.navigateToHome(store.getState().lang.rtl);
    } else {
      nv.init('MAIN_STACK', {
        rtl: store.getState().lang.rtl,
        name: 'StartApp',
      });
    }
    // if (exist) {
    //   store.getState().lang.rtl
    //     ? nv.navigateToHomeAr(store.getState().lang.rtl)
    //     : nv.navigateToHome(store.getState().lang.rtl);
    // } else {
    //   nv.init('MAIN_STACK', {
    //     rtl: store.getState().lang.rtl,
    //     name: 'StartApp',
    //   });
    // }
  });
};

export const startComponentDidAppearListener = (rtl) => {
  Navigation.events().registerComponentDidAppearListener(
    ({ componentId, componentName }) => {
      if (componentId === 'MyAccount') {
        nv.setTab(rtl ? 0 : 4);
      } else if (componentId === 'Home') {
        nv.setTab(rtl ? 4 : 0);
      } else if (componentId === 'Categories') {
        nv.setTab(rtl ? 3 : 1);
      } else if (componentId === 'MyOrders') {
        nv.setTab(rtl ? 2 : 2);
      } else if (componentId === 'Favorite') {
        nv.setTab(rtl ? 1 : 3);
      }
    },
  );
};
