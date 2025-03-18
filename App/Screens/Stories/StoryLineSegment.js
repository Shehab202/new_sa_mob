import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, FlatList, I18nManager, Platform, Animated } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';

const StoryLineSegment = (props) => {
    const { width, loaded, step, currentStep, onFinish } = props;
    const [startedAnim, setStartedAnim] = useState(false);
    const fill = useRef(new Animated.Value(0));
    const Timer = 4000;

    useEffect(() => {
        if ((step === currentStep) && loaded && !startedAnim) {
            startAnimation();
        }
    }, [loaded, step, currentStep]);

    const startAnimation = () => {
        setStartedAnim(true);
        Animated.timing(fill.current, {
            toValue: width,
            duration: Timer,
        }).start(() => {
            onFinish();
        });
    }

    return (
        <Animated.View style={{ flex: 1, width: step > currentStep ? width : fill.current, backgroundColor: step > currentStep ? "white" : colors.textSecondary }} />
    );
}

export default StoryLineSegment;