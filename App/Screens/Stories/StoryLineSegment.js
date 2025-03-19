import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, FlatList, I18nManager, Platform, Animated, TouchableWithoutFeedback } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';

const StoryLineSegment = (props) => {
    const { width, loaded, step, currentStep, pausedStep, onFinish } = props;
    const [startedAnim, setStartedAnim] = useState(false);
    const fill = useRef(new Animated.Value(0));
    const Timer = useRef(4000);

    useEffect(() => {
        if ((step === currentStep) && loaded && !startedAnim && pausedStep === -1) {
            startAnimation();
        }
        else if (startedAnim && (step === pausedStep)) {
            holdAnimation();
        }
        else {
            endAnimation();
        }
    }, [loaded, step, currentStep, pausedStep]);

    const startAnimation = () => {
        setStartedAnim(true);
        Animated.timing(fill.current, {
            toValue: width,
            duration: Timer.current,
            useNativeDriver: false,
        }).start(({ finished }) => {
            if (finished) {
                onFinish();
            }
        });
    }

    const holdAnimation = () => {
        setStartedAnim(false);
        fill.current.stopAnimation();
        Timer.current = 4000 - (4000 * fill.current.__getValue() / width);
    }

    const endAnimation = () => {
        if (step < currentStep) {
            fill.current.setValue(width);
        }
    }

    return (
        <Animated.View style={{ flex: 1, width: step > currentStep ? width : fill.current, backgroundColor: step > currentStep ? "white" : colors.textSecondary }} />
    );
}

export default StoryLineSegment;