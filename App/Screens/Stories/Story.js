import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, FlatList, I18nManager, Platform, Animated, TouchableWithoutFeedback, Linking } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import StoryLineSegment from './StoryLineSegment';

const Story = (props) => {
    const { adCategory } = props.route.params || {};
    const navigation = useNavigation();
    const { rtl } = useSelector((state) => ({
        rtl: state.lang.rtl,
    }));
    const [step, setStep] = useState(0);
    const [loaded, setLoaded] = useState(false);
    const [pausedStep, setPausedStep] = useState(-1);

    const moveToAnotherContent = () => {
        if (adCategory.ads.length <= step + 1) {
            navigation.pop();
            return;
        }
        setStep(step + 1);
        setLoaded(false);
    }

    const renderSteps = () => {
        let _steps = adCategory.ads.map((item, index) => {
            return (
                <View key={`segment_${index}`} style={{ width: scaledWidth(90) / adCategory.ads.length - scale(4), marginHorizontal: scale(2), backgroundColor: "white", height: scaledHeight(0.7), borderRadius: 5, overflow: "hidden" }}>
                    <StoryLineSegment width={scaledWidth(90) / adCategory.ads.length - scale(4)} loaded={loaded} step={index} currentStep={step} pausedStep={pausedStep} onFinish={() => {
                        moveToAnotherContent();
                    }} />
                </View>
            );
        });

        return _steps;
    }

    const renderContent = () => {
        if (adCategory.ads[step].image) {
            return <FastImage source={{ uri: `${adCategory.ads[step].image}` }} style={{ flex: 1, width: scaledWidth(90), overflow: "hidden", borderRadius: 15 }} resizeMode={FastImage.resizeMode.stretch} defaultSource={Images.logoDefaultSmall} onLoadStart={() => {
                setLoaded(false);
            }} onLoadEnd={() => {
                setLoaded(true);
            }} />
        }
        else {
            if (!loaded) {
                setLoaded(true);
            }
            return (
                <View style={{ flex: 1, backgroundColor: colors.textPrimary, overflow: "hidden", borderRadius: 15, width: scaledWidth(90), alignItems: 'center', justifyContent: "center" }}>
                    <Text onPress={() => {
                        Linking.openURL(`${adCategory.ads[step].video}`);
                        moveToAnotherContent();
                    }} line size={10} bold numberOfLines={2} color={"white"} style={{ textAlign: 'center' }}>{adCategory.ads[step].video}</Text>
                </View>
            );
        }
    }

    return (
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.8)" }}>
            <TouchableOpacity activeOpacity={1} style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', marginTop: scale(15), flexDirection: 'row', ...defaultStyles.iosMargin() }}
                onPress={() => {
                    moveToAnotherContent();
                }}>
                {renderSteps()}
            </TouchableOpacity>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: scale(20), marginTop: scale(15) }}>
                <TouchableOpacity activeOpacity={0.8} style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: "white", ...defaultStyles.circle(10) }} onPress={() => {
                    navigation.pop();
                }}>
                    <Icon name="arrowright" type="AntDesign" color={colors.textPrimary} size={9} reverse />
                </TouchableOpacity>
                <Text color="white" size={7.5} style={{ marginHorizontal: scale(10), lineHeight: lineScale(9), marginTop: scale(6) }}>{adCategory.name}</Text>
            </View>
            <TouchableWithoutFeedback style={{ flex: 1 }} onPress={() => {
                setPausedStep(pausedStep !== -1 ? -1 : step);
            }}>
                <View style={{ flex: 1, marginTop: scale(10), marginBottom: scale(20), alignItems: 'center', justifyContent: 'center', borderRadius: 15, ...defaultStyles.iosBottomMargin() }}>
                    {renderContent()}
                </View>
            </TouchableWithoutFeedback>
        </View>
    );
}

export default Story;