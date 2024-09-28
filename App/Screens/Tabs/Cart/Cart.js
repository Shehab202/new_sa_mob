import { CommonActions } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { Header } from '../../../Components';
import colors from '../../../Utils/colors';

const Cart = (props) => {
    const { t, i18n } = useTranslation();
    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header title={t('cart')} navigation={props.navigation} overrideBack={() => {
                props.navigation.dispatch(CommonActions.reset({
                    index: 0,
                    routes: [{ name: "AppScreenNavigation" }]
                    // AppScreenNavigation
                    // Intro
                }))
            }} />
        </View>
    );
}

export default Cart;