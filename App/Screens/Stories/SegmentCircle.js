import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, Platform } from 'react-native';
import FastImage from 'react-native-fast-image';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Header, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';

const SegmentCircle = (props) => {
    const { adCategory } = props;
    const navigation = useNavigation();

    const createSegmentedCircle = () => {
        const radius = scaledWidth(14) / 2;
        const center = scaledWidth(16) / 2;
        if (!adCategory.ads || adCategory.ads?.length === 1) {
            return <Circle cx={center} cy={center} r={radius} fill="none" stroke={colors.textSecondary} strokeWidth={2} />
        }
        let svgs = '';
        const angleStep = 360 / adCategory.ads.length;
        const gapAngle = 4;

        svgs = adCategory.ads.map((it, index) => {
            const startAngle = angleStep * index;
            const startAngleAfterGap = startAngle + gapAngle;
            const endAngle = startAngle + angleStep;
            const endAngleAfterGap = endAngle - gapAngle;

            // Convert angles to radians
            const startX = center + radius * Math.cos((Math.PI / 180) * startAngleAfterGap);
            const startY = center + radius * Math.sin((Math.PI / 180) * startAngleAfterGap);
            const endX = center + radius * Math.cos((Math.PI / 180) * endAngleAfterGap);
            const endY = center + radius * Math.sin((Math.PI / 180) * endAngleAfterGap);

            // Create the arc path for each segment
            const largeArcFlag = angleStep > 180 ? 1 : 0;  // Determines if the arc should be large or small
            const pathData = `M ${startX} ${startY} 
            A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`;
            return <Path d={`${pathData}`} fill="none" stroke={colors.textSecondary} strokeWidth={2} />
        });
        return svgs;
    }

    return (
        <View style={{ alignItems: 'center', alignSelf: 'stretch', justifyContent: "center", maxWidth: scaledWidth(18) }}>
            <TouchableOpacity style={{ alignItems: "center", justifyContent: 'center', width: scaledWidth(16), height: scaledWidth(16) }} activeOpacity={0.8} onPress={() => {
                navigation.navigate('Story', { adCategory: adCategory });
            }}>
                <Svg width={scaledWidth(16)} height={scaledWidth(16)}>
                    <G transform={`rotate(90, ${scaledWidth(16) / 2}, ${scaledWidth(16) / 2})`}>
                        {createSegmentedCircle()}
                    </G>
                </Svg>
                <View style={{ position: 'absolute', width: scaledWidth(16), height: scaledWidth(16), top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
                    <FastImage source={{ uri: `${adCategory.image}` }} resizeMode="stretch" defaultSource={Images.logoDefaultSmall}
                        style={{ width: scaledWidth(12), height: scaledWidth(12), borderRadius: scaledWidth(12) / 2 }} />
                </View>
            </TouchableOpacity>
            <Text size={7} numberOfLines={1} style={{ marginTop: scale(2), lineHeight: lineScale(9) }}>{adCategory.name}</Text>
        </View>
    );
}

export default SegmentCircle;