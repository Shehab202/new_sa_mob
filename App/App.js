import React, { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { store } from './Redux/store';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from 'react-query';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import appsFlyer from 'react-native-appsflyer';
import { getLang } from './Redux/lang';
import { initInternetConnection, isOldVersion } from './Redux/network';
import { setLangHeader } from './Utils/api';
import { DEFAULT_RTL } from './configs';
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from './Translations/en.json';
import ar from './Translations/ar.json';
import { autoLogin, getInstallmentMethods, getPaymentMethods } from './Redux/auth';
import { getSlider, getSliderCatrgory } from './Redux/slider';
import MainStackNavigation from './Navigation/MainStackNavigation';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App = () => {
    const [initialScreen, setInitialScreen] = useState('');
    const client = new QueryClient();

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

    useEffect(() => {
        AppState.addEventListener('change', _handleAppStateChange);
        startApp();
    }, []);

    const startApp = async () => {
        initInternetConnection();

        const [rtl, needed] = await Promise.all([getLang(), isOldVersion()]);

        setLangHeader(rtl ? 'ar' : 'en');

        i18n.use(initReactI18next).init({
            compatibilityJSON: 'v3',
            lng: rtl ? 'ar' : 'en',
            fallbackLng: DEFAULT_RTL ? 'ar' : 'en',
            resources: {
                en: en,
                ar: ar
            }
        });
        if (needed) {
            setInitialScreen('UpdateNeeded');
            return;
        }

        const [userExist, slider, sliderCat, payment, installment] = await Promise.all([autoLogin(), getSlider(), getSliderCatrgory(), getPaymentMethods(), getInstallmentMethods()]);

        initializeAppFlyer();

        setInitialScreen(store.getState().auth.init ? "AppScreenNavigation" : "Intro");
    }

    if (!initialScreen) {
        return;
    }

    return (
        <Provider store={store}>
            <QueryClientProvider client={client}>
                <SafeAreaProvider>
                    <MainStackNavigation actionText={initialScreen} />
                </SafeAreaProvider>
            </QueryClientProvider>
        </Provider>
    );
}

export default App;