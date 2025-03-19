import React, { useEffect } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../Screens/Tabs/Home/Home';
import MyOrders from '../Screens/Tabs/MyOrders/MyOrders';
import Cart from '../Screens/Tabs/Cart/Cart';
import Favorite from '../Screens/Tabs/Favorite/Favorite';
import More from '../Screens/Tabs/More/More';
import { useTranslation } from 'react-i18next';
import Images from '../Assets/Images';
import defaultStyles from '../Utils/defaultStyles';
import { TabButton } from './TabButton';
import { scale, scaledHeight } from '../Utils/responsiveUtils';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { store } from '../Redux/store';

const Tab = createBottomTabNavigator();

const TabNavigation = (props) => {
    const { t, i18n } = useTranslation();
    const insets = useSafeAreaInsets();

    return (
        <Tab.Navigator initialRouteName="Home"
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    if (route.name === 'Home') {
                        return <TabButton text={t('home')} focused={focused} imgActive={Images.homeActiveImg} imgInactive={Images.homeInactiveImg} />
                    }
                    else if (route.name === 'MyOrders') {
                        return <TabButton text={t('My orders')} focused={focused} imgActive={Images.myOrdersActiveImg} imgInactive={Images.myOrdersInactiveImg} />
                    }
                    else if (route.name === 'Cart') {
                        return <TabButton text={t('cart')} showBadge focused={focused} imgActive={Images.cartInactiveImg} imgInactive={Images.cartInactiveImg} />
                    }
                    else if (route.name === 'Favorite') {
                        return <TabButton text={t('Favorite')} focused={focused} imgActive={Images.favoriteActiveImg} imgInactive={Images.favoriteInactiveImg} />
                    }
                    else if (route.name === 'More') {
                        return <TabButton text={t('more')} focused={focused} imgActive={Images.moreActiveImg} imgInactive={Images.moreInactiveImg} />
                    }
                },
                tabBarLabelStyle: { display: "none" },
                tabBarStyle: route.name === 'Cart' ? { display: "none" } : {
                    height: scaledHeight(10) + insets.bottom, paddingHorizontal: scale(8), elevation: 2,
                    shadowColor: "black", shadowOffset: { height: 10 }, shadowRadius: 10, shadowOpacity: 0.4, borderWidth: 0
                },
                tabBarHideOnKeyboard: true,
            })}
        >
            <Tab.Screen name="Home" component={Home} options={{ ...defaultStyles.statusBarPrimary, unmountOnBlur: false }} />
            <Tab.Screen name="MyOrders" component={MyOrders} listeners={({ navigation }) => ({
                tabPress: (e) => {
                    if (!store.getState().auth.token) {
                        e.preventDefault();
                        navigation.navigate('LoginModal');
                    }
                }
            })} options={defaultStyles.statusBarPrimary} />
            <Tab.Screen name="Cart" component={Cart} listeners={({ navigation }) => ({
                tabPress: (e) => {
                    if (!store.getState().auth.token) {
                        e.preventDefault();
                        navigation.navigate('LoginModal');
                    }
                }
            })} options={defaultStyles.statusBarPrimary} />
            <Tab.Screen name="Favorite" component={Favorite} listeners={({ navigation }) => ({
                tabPress: (e) => {
                    if (!store.getState().auth.token) {
                        e.preventDefault();
                        navigation.navigate('LoginModal');
                    }
                }
            })} options={defaultStyles.statusBarPrimary} />
            <Tab.Screen name="More" component={More} options={{ ...defaultStyles.statusBarPrimary, unmountOnBlur: false }} />
        </Tab.Navigator>
    );
}

export default TabNavigation;