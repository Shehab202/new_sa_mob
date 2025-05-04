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

const Stack = createNativeStackNavigator();

const MainStackNavigation = (props) => {

    useEffect(() => {
        SplashScreen.hide();
    }, []);

    return (
        <NavigationContainer linking={linking} ref={navigationRef}>
            <Stack.Navigator initialRouteName={props.actionText}>
                <Stack.Screen name="AppScreenNavigation" component={AppScreenNavigation} options={defaultStyles.statusBarPrimary} />
                <Stack.Screen name="UpdateNeeded" component={UpdateNeeded} options={defaultStyles.statusBarPrimary} />
                <Stack.Screen name="Intro" component={Intro} options={defaultStyles.statusBarPrimary} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default MainStackNavigation;