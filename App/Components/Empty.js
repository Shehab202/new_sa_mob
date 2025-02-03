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
import Button from "./Button";

const Empty = (props) => {
    const { t, i18n } = useTranslation();
    const { image, text, subText, retry } = props;
    const { isConnected } = useSelector((state) => ({
        isConnected: state.network.isConnected,
    }))

    if (!isConnected) {
        return (
            <View style={[{ flex: 1, alignItems: "center", justifyContent: 'center' }, props.customStyle]}>
                <Icon name="wifi-off" type="MaterialIcons" color={colors.textPrimary} size={28} />
                <Text bold size={7.5} style={{ marginTop: scale(2) }}>{t('network_error')}</Text>
            </View>
        );
    }

    if (retry) {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('ui-error-happened')}</Text>
                <Button title={t('ui-retry')} style={{ alignItems: "center", paddingHorizontal: scale(20), paddingBottom: scale(2), paddingTop: scale(2) }} radius={20}
                    backgroundColor={colors.buttonPrimary} color="white" onPress={() => {
                        retry();
                    }} />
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