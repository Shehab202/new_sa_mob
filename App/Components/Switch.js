import React, { useEffect, useRef } from "react";
import { Animated, View, TouchableOpacity } from 'react-native';
import { useSelector } from "react-redux";
import { scale, scaledHeight, scaledWidth } from "../Utils/responsiveUtils";
import { RectButton } from 'react-native-gesture-handler';

const Switch = (props) => {
    const rtl = useSelector(state => state.lang.rtl);
    const anim = useRef(new Animated.Value(parseInt(scale(3))));
    const { reducedSize } = props;
    const TRACK_LENGTH = reducedSize ? 10 : 12;
    const BALL_SIZE = reducedSize ? 4 : 4.5;

    useEffect(() => {
        moveCircle(props.active);
    }, [props.active]);

    const moveCircle = (active) => {
        if (active) {
            Animated.timing(anim.current, {
                toValue: parseInt(rtl ? -scaledWidth(TRACK_LENGTH - BALL_SIZE) + scale(3) : scaledWidth(TRACK_LENGTH - BALL_SIZE) - scale(3)),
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
        <RectButton underlayColor={"rgba(0,0,0,0.9)"}
            style={{
                width: scaledWidth(TRACK_LENGTH), height: scaledWidth(reducedSize ? 5 : 5.5), borderRadius: scaledWidth(reducedSize ? 5 : 5.5) / 2, justifyContent: 'center',
                backgroundColor: props.active ? "#2E7CBE" : "rgba(156, 156, 156, 0.27)",
            }} enabled={props.disabled ? false : true} onPress={() => { props.onPress() }}>
            <Animated.View style={{
                width: scaledWidth(BALL_SIZE), height: scaledWidth(BALL_SIZE), borderRadius: scaledWidth(BALL_SIZE) / 2,
                backgroundColor: props.active ? "white" : "rgb(156, 156, 156)",
                transform: [{ translateX: anim.current }]
            }}>

            </Animated.View>
        </RectButton>
    );
}

export default Switch;