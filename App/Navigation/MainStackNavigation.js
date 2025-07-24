import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from 'react-native-splash-screen';
import defaultStyles from '../Utils/defaultStyles';

// Screens
import UpdateNeeded from '../Screens/UpdateNeeded/UpdateNeeded';
import Intro from '../Screens/Intro/Intro';
import AppScreenNavigation from './AppScreenNavigation';
import linking from '../DeepLinking';
import { navigationRef } from './NavigationRef';
import { DEVELOPMENT, TEST_RELEASE } from '../configs';
import { View } from 'react-native';
import Text from '../Components/Text';
import { lineScale } from '../Utils/responsiveUtils';
import { store } from '../Redux/store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import ShowMessage from '../Utils/ShowMessage';

const Stack = createNativeStackNavigator();

const MainStackNavigation = (props) => {

    useEffect(() => {
        SplashScreen.hide();
    }, []);

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <NavigationContainer linking={linking} ref={navigationRef} onUnhandledAction={(action) => {
                console.log("WARNINIG::::: ", action);
                // ShowMessage("ERROR NAVIGATION");
            }}>
                {TEST_RELEASE && DEVELOPMENT ? <View style={{ alignSelf: 'stretch', backgroundColor: "gray", alignItems: 'center', justifyContent: 'center', ...defaultStyles.iosPadding() }}>
                    <Text color={"white"} size={6.5} style={{ lineHeight: lineScale(9) }}>{`${store.getState().network.version}${TEST_RELEASE}`}</Text>
                </View> : null}
                <Stack.Navigator initialRouteName={props.actionText}>
                    <Stack.Screen name="AppScreenNavigation" component={AppScreenNavigation} options={defaultStyles.statusBarPrimary} />
                    <Stack.Screen name="UpdateNeeded" component={UpdateNeeded} options={defaultStyles.statusBarPrimary} />
                    <Stack.Screen name="Intro" component={Intro} options={defaultStyles.statusBarPrimary} />
                </Stack.Navigator>
            </NavigationContainer>
        </GestureHandlerRootView>
    );
}

export default MainStackNavigation;