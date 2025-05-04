import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import colors from '../Utils/colors';
import { scale, scaledHeight, scaledWidth } from '../Utils/responsiveUtils';
import Icon from './Icon';

const RadioButton = (props) => {

    const { style, active, circle, borderRadius, innerBorderRadius, size, innerSize, inActiveBorderColor,
        borderColor, innerColor, backgroundColor, disabled, onPress, check, borderWidth, toggle, } = props;

    const [isActive, setIsActive] = useState(active);

    let _size = size || 5.5;
    let _innerSize = innerSize || 3.8;

    useEffect(() => {
        setIsActive(active);
    }, [active]);

    return (
        <TouchableOpacity style={[{
            borderRadius: borderRadius || 6, borderWidth: borderWidth || 1.5, borderColor: isActive ? borderColor ? borderColor : colors.buttonPrimary : inActiveBorderColor ? inActiveBorderColor : '#D0D0D0',
            alignItems: 'center', justifyContent: 'center', width: scaledWidth(_size), height: scaledWidth(_size), overflow: "hidden",
        }, circle && { width: scaledWidth(_size), height: scaledWidth(_size), borderRadius: scaledWidth(_size) / 2, borderWidth: borderWidth || 1 }, backgroundColor && { backgroundColor: backgroundColor }, style]}
            disabled={disabled} onPress={() => {
                if (!toggle) {
                    setIsActive(!isActive);
                }
                if (onPress) {
                    onPress(!isActive);
                }
            }}>
            {isActive ? <View style={[{
                width: scaledWidth(_innerSize), height: scaledWidth(_innerSize), alignSelf: 'center', backgroundColor: innerColor ? innerColor : colors.textTriary,
                borderRadius: innerBorderRadius || 4, alignItems: 'center', justifyContent: 'center', overflow: "hidden",
            }, circle && { width: scaledWidth(_innerSize), height: scaledWidth(_innerSize), borderRadius: scaledWidth(_innerSize) / 2 }]}>
                {check ? <Icon name="check-bold" type="MaterialCommunityIcons" color="white" size={8} /> : null}
            </View> : null}
        </TouchableOpacity>
    );
}

export default RadioButton;