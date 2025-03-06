import React, { Component } from 'react';
import { Text as NText, Platform } from 'react-native';
import { useSelector } from 'react-redux';
import colors from '../Utils/colors';
import defaultStyles from '../Utils/defaultStyles';
import { responsiveFontSize, scale } from '../Utils/responsiveUtils';

const Text = (props) => {
    const rtl = useSelector(state => state.lang.rtl);
    let {
        size,
        color,
        style,
        semiBold,
        bold,
        line,
        currency,
        ...rest
    } = props;
    return (
        <NText {...rest} style={[{ ...defaultStyles.text }, 
            { textAlign: 'left' }, !rtl && Platform.OS !== 'ios' ? { paddingTop: scale(3) } : {},
            bold ? { fontFamily: Platform.OS === 'ios' ? 'NotoKufiArabic-Bold' : 'helvetica-neue-w23-for-sky-bd' } : { fontFamily: Platform.OS === 'ios' ? 'NotoKufiArabic-Regular' : 'Helvetica_Neue_LT_Arabic' },
            color ? { color: color } : null,
            line ? { textDecorationLine: 'underline' } : null,
            currency ? { fontFamily: Platform.OS === 'ios' ? "sarRegular" : "sar-Regular" } : {},
            size ? { fontSize: responsiveFontSize(Platform.OS === 'ios' ? size - 0.5 : size) } : {}, style]}>
            {props.children}
        </NText>
    );
}

export default Text;