import React, { useEffect } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTranslation } from "react-i18next";
import { Image, Text } from '../Components';
import { scale, scaledWidth } from '../Utils/responsiveUtils';
import colors from '../Utils/colors';
import { Icon } from '../Components/Icon';
import Images from '../Assets/Images';


export const TabButton = (props) => {
    const { route, focused, imgActive, imgInactive, text } = props;

    return (
        <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' }}>
            <View style={{
                alignItems: "center", justifyContent: 'center', width: scaledWidth(11), height: scaledWidth(11), borderRadius: scaledWidth(11) / 2,
                backgroundColor: focused ? colors.textSecondary : "#F3F3F3", marginTop: scale(2)
            }}>
                <Image source={focused ? imgActive : imgInactive} style={{ width: scaledWidth(6), height: scaledWidth(6) }} />
            </View>

            <Text color={focused ? colors.textSecondary : "#222224"} size={6}>{text}</Text>
        </View>
    );
}