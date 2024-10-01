import React, { useEffect } from 'react';
import defaultStyles from '../Utils/defaultStyles';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import TabNavigation from './TabNavigation';
import Terms from '../Screens/Terms/Terms';
import Settings from '../Screens/Settings/Settings';

const Stack = createNativeStackNavigator();

const AppScreenNavigation = (props) => {

    return (
        <Stack.Navigator initialRouteName='TabNavigation'>
            <Stack.Screen name="TabNavigation" component={TabNavigation} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Terms" component={Terms} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Settings" component={Settings} options={defaultStyles.statusBarPrimary} />
        </Stack.Navigator>
    );
}

export default AppScreenNavigation;