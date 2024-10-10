import { CommonActions } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Empty, Header } from '../../../Components';
import colors from '../../../Utils/colors';
import { scale } from '../../../Utils/responsiveUtils';

const Cart = (props) => {
    const { t, i18n } = useTranslation();
    const { insideNav } = props.route.params || {};
    const { products } = useSelector(state => ({
        products: state.cart.products,
    }));

    const renderEmptyCart = () => {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: "center" }}>
                <Empty image={Images.emptyCart} text={t('noCarsFound')} subText={t('browseAndChooseCar')} />
            </View>
        );
    }

    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header title={t('cart')} navigation={props.navigation} overrideBack={() => {
                // props.navigation.dispatch(CommonActions.reset({
                //     index: 0,
                //     routes: [{ name: "AppScreenNavigation" }]
                //     // AppScreenNavigation
                //     // Intro
                // }))
                if (insideNav) {
                    props.navigation.pop();
                }
                else {
                    props.navigation.jumpTo('Home');
                }
            }} />

            <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: scale(10) }}>
                {products.length !== 0 ? null : renderEmptyCart()}
            </View>
        </View>
    );
}

export default Cart;