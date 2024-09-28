import React, { useEffect, useRef } from "react";
import { Animated, View, TouchableOpacity } from 'react-native';
import { useSelector } from "react-redux";
import { scale, scaledHeight, scaledWidth } from "../Utils/responsiveUtils";

const Switch = (props) => {
    const rtl = useSelector(state => state.lang.rtl);
    const anim = useRef(new Animated.Value(parseInt(scale(3))));

    useEffect(() => {
        moveCircle(props.active);
    }, [props.active]);

    const moveCircle = (active) => {
        if (active) {
            Animated.timing(anim.current, {
                toValue: parseInt(rtl ? -scaledWidth(13 - 4.5) + scale(3) : scaledWidth(13 - 4.5) - scale(3)),
                duration: 250,
            }).start();
        }
        else {
            Animated.timing(anim.current, {
                toValue: parseInt(scale(rtl ? -3 : 3)),
                duration: 250,
            }).start();
        }
    }

    return (
        <TouchableOpacity activeOpacity={1}
            style={{
                width: scaledWidth(13), height: scaledWidth(5.5), borderRadius: scaledWidth(5.5) / 2, justifyContent: 'center',
                backgroundColor: props.active ? "rgba(108, 193, 101, 0.27)" : "rgba(156, 156, 156, 0.27)",
            }} disabled={props.disabled} onPress={() => { props.onPress() }}>
            <Animated.View style={{
                width: scaledWidth(4.5), height: scaledWidth(4.5), borderRadius: scaledWidth(4.5) / 2,
                backgroundColor: props.active ? "rgb(108, 193, 101)" : "rgb(156, 156, 156)",
                transform: [{ translateX: anim.current }]
            }}>

            </Animated.View>
        </TouchableOpacity>
    );
}

export default Switch;