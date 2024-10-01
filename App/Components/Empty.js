import React, { useEffect, useRef, useState } from "react";
import { View } from 'react-native';
import { scale, scaledHeight, scaledWidth } from "../Utils/responsiveUtils";
import { useSelector } from "react-redux";
import colors from "../Utils/colors";
import defaultStyles from "../Utils/defaultStyles";
import { useTranslation } from "react-i18next";
import Images from "../Assets/Images";
import { Image, Text } from "../../src/ui";

export const Empty = (props) => {
    const { t, i18n } = useTranslation();
    const { image, text, subText } = props;
    return (
        <View style={[{ flex: 1, alignItems: "center", justifyContent: 'center' }, props.customStyle]}>
            <Image equalSize={20} source={image} style={{ alignSelf: 'center', justifyContent: 'center' }} />
            <Text bold size={7.5}>{text}</Text>
            <Text color={colors.textTriary} size={6.5}>{subText}</Text>
        </View>
    )
}