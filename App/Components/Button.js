import React, { useEffect } from "react";
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, Platform, Keyboard} from 'react-native';
import defaultStyles from "../Utils/defaultStyles";
import { responsiveFontSize, scale, scaledWidth } from "../Utils/responsiveUtils";

const Button = (props) => {
    let {
        linear,
        children,
        onPress,
        title,
        backgroundColor,
        color,
        colorsLinear,
        start,
        end,
        circle,
        radius,
        style,
        bold,
        size,
        elevation,
        loading,
        semiBold,
        ...rest
    } = props;

    let linearProps = linear ? {
        start: start ? start : { x: 0, y: 0 },
        end: end ? end : { x: 1, y: 0.5 },
        colors: colorsLinear ? colorsLinear : ['#343E48', '#000000']
    } : {};

    let radiusProps = {};

    circle && (
        radiusProps = {
            width: scaledWidth(circle),
            height: scaledWidth(circle),
            borderRadius: scaledWidth(circle) / 2,
        }
    );

    let elevationProps = {};
    elevation && (
        elevationProps = {
            elevation: elevation,
            shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
            shadowColor: '#000000',
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 4 }
        }
    );

    const handlePress = () => {
        Keyboard.dismiss();
        onPress();
    }

    return (
        <TouchableOpacity {...rest}
            style={[defaultStyles.button, backgroundColor && { backgroundColor: backgroundColor }, radius && { borderRadius: scale(radius) },
                elevationProps, radiusProps, style]}
            onPress={loading ? undefined : handlePress} activeOpacity={0.9}>
            {loading ? <ActivityIndicator color={defaultStyles.buttonLoading} size={responsiveFontSize(7)} style={{ paddingVertical: scale(8) }} /> :
                <>
                    {title && <Text style={[bold ? defaultStyles.textBold : semiBold ? defaultStyles.textSemiBold : defaultStyles.text, color && { color: color }, size && { fontSize: responsiveFontSize(Platform.OS === 'ios' ? size - 0.5 : size) }]}>{title}</Text>}
                    {children}
                </>}
        </TouchableOpacity>
    );
}

export default Button;