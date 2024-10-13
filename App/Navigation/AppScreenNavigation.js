import React, { useEffect } from 'react';
import defaultStyles from '../Utils/defaultStyles';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import TabNavigation from './TabNavigation';
import Terms from '../Screens/Terms/Terms';
import Settings from '../Screens/Settings/Settings';
import Login from '../Screens/Login/Login';
import { ForgetPassword } from '../Screens/ForgetPassword/ForgetPassword';
import LogoutModal from '../Screens/Tabs/More/LogoutModal';
import Signup from '../Screens/Signup/Signup';
import ServiceUnavailableModal from '../Screens/Tabs/Home/ServiceUnavailableModal';
import Notifications from '../Screens/Notifications/Notifications';

const Stack = createNativeStackNavigator();

const AppScreenNavigation = (props) => {

    return (
        <Stack.Navigator initialRouteName='TabNavigation'>
            <Stack.Screen name="TabNavigation" component={TabNavigation} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Terms" component={Terms} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Settings" component={Settings} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Login" component={Login} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="ForgetPassword" component={ForgetPassword} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Signup" component={Signup} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Notifications" component={Notifications} options={defaultStyles.statusBarPrimary} />
            {/* { MODALS } */}
            <Stack.Screen name="LogoutModal" component={LogoutModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="ServiceUnavailableModal" component={ServiceUnavailableModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
        </Stack.Navigator>
    );
}

export default AppScreenNavigation;