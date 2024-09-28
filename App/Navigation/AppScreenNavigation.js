import React, { useEffect } from 'react';
import defaultStyles from '../Utils/defaultStyles';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import Terms from '../Screens/Terms/Terms';
import TabNavigation from './TabNavigation';

const Stack = createNativeStackNavigator();

const AppScreenNavigation = (props) => {

    return (
        <Stack.Navigator initialRouteName='TabNavigation'>
            <Stack.Screen name="TabNavigation" component={TabNavigation} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Terms" component={Terms} options={defaultStyles.statusBarPrimary} />
        </Stack.Navigator>
    );
}

export default AppScreenNavigation;