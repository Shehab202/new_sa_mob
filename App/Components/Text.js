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
        ...rest
    } = props;
    return (
        <NText {...rest} style={[{ ...defaultStyles.text }, 
            { textAlign: 'left' },
            bold ? { fontFamily: Platform.OS === 'ios' ? 'Dubai-Bold' : 'helvetica-neue-w23-for-sky-bd' } : { fontFamily: Platform.OS === 'ios' ? 'Dubai-Medium' : 'Helvetica_Neue_LT_Arabic' },
            color ? { color: color } : null,
            size ? { fontSize: responsiveFontSize(size) } : {}, style]}>
            {props.children}
        </NText>
    );
}

export default Text;