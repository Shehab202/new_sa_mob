import React, { useEffect } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTranslation } from "react-i18next";
import { Image, Text } from '../Components';
import { scale, scaledWidth } from '../Utils/responsiveUtils';
import colors from '../Utils/colors';
import { Icon } from '../Components/Icon';
import Images from '../Assets/Images';
import { useSelector } from 'react-redux';
import defaultStyles from '../Utils/defaultStyles';


export const TabButton = (props) => {
    const { route, focused, imgActive, imgInactive, text, showBadge } = props;
    const { productsCount } = useSelector(state => ({
        productsCount: state.cart.productsCount,
    }))

    return (
        <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' }}>
            <View style={{
                alignItems: "center", justifyContent: 'center', width: scaledWidth(11), height: scaledWidth(11), borderRadius: scaledWidth(11) / 2,
                backgroundColor: focused ? colors.textSecondary : "#F3F3F3", marginTop: scale(2)
            }}>
                <Image source={focused ? imgActive : imgInactive} style={{ width: scaledWidth(6), height: scaledWidth(6) }} />
            </View>
            {productsCount > 0 && showBadge ? <View style={{ position: "absolute", right: scaledWidth(4), top: scaledWidth(1), backgroundColor: colors.textSecondary, ...defaultStyles.circle(2.5) }} /> : null}
            <Text color={focused ? colors.textSecondary : "#222224"} size={6}>{text}</Text>
        </View>
    );
}