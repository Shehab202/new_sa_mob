import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Button, Header, Icon, Image, Text } from '../../../Components';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { lineScale, scale, scaledWidth } from '../../../Utils/responsiveUtils';

const OptionRow = (props) => {
    const { t, i18n } = useTranslation();
    const { image, text, logout, onPress, share, small, big } = props;

    return (
        <TouchableOpacity activeOpacity={0.8} style={{
            alignSelf: "stretch", borderRadius: 20 + scale(5), paddingHorizontal: scale(5), marginTop: scale(8),
            paddingVertical: scale(4), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
            backgroundColor: "#EDEDED", marginHorizontal: scale(20),
        }}
            onPress={() => {
                if (onPress) {
                    onPress();
                }
            }}>
            <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(10) }}>
                <FastImage source={image} style={{ width: scaledWidth(small ? 5.5 : big ? 6.5 : 6), height: scaledWidth(small ? 5.5 : big ? 6.5 : 6) }} resizeMode="contain" />
            </View>

            <View style={{ flex: 1, paddingHorizontal: scale(15), justifyContent: "center" }}>
                <Text size={7} color={logout ? colors.highlight : colors.textPrimary}>{text}</Text>
            </View>

            {share || logout ? null : <Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={8} reverse style={{ paddingHorizontal: scale(10) }} />}
        </TouchableOpacity>
    );
}

export default OptionRow;