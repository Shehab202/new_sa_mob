import React, { useEffect, useRef, useState } from "react";
import { View } from 'react-native';
import { lineScale, scale, scaledHeight, scaledWidth } from "../Utils/responsiveUtils";
import { useSelector } from "react-redux";
import colors from "../Utils/colors";
import defaultStyles from "../Utils/defaultStyles";
import { useTranslation } from "react-i18next";
import Images from "../Assets/Images";
import { Image, Text } from "../Components";
import Icon from "./Icon";

const Empty = (props) => {
    const { t, i18n } = useTranslation();
    const { image, text, subText } = props;
    const { isConnected } = useSelector((state) => ({
        isConnected: state.network.isConnected,
    }))

    if (!isConnected) {
        return (
            <View style={[{ flex: 1, alignItems: "center", justifyContent: 'center' }, props.customStyle]}>
                <Icon name="wifi-off" type="MaterialIcons" color={colors.textPrimary} size={20} />
                <Text bold size={7.5} style={{ marginTop: scale(2) }}>{t('network_error')}</Text>
            </View>
        );
    }
    return (
        <View style={[{ flex: 1, alignItems: "center", justifyContent: 'center' }, props.customStyle]}>
            {image ? <Image equalSize={13} source={image} style={{ alignSelf: 'center', justifyContent: 'center' }} /> : null}
            <Text bold size={7.5} style={{ marginTop: scale(2) }}>{text}</Text>
            {subText ? <Text color={colors.textTriary} size={6.5}>{subText}</Text> : null}
        </View>
    )
}

export default Empty;