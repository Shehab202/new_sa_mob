import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, Linking, Animated } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';

const ProductWarranty = (props) => {
    const { t } = useTranslation();
    const { data } = props;
    const { rtl, company } = useSelector(state => ({
        rtl: state.lang.rtl,
        company: state.auth.company,
    }));

    if (data.warrantyCoverage) {
        return (
            <View style={{ alignSelf: 'stretch', marginHorizontal: scale(20), marginTop: scale(6) }}>
                <View style={{ alignSelf: 'stretch', alignItems: 'center' }}>
                    <Image source={Images.warrantyTabGrad} width={10} height={6} />
                    <Text color={colors.textSecondary} size={8} bold style={{ marginTop: -scale(22) }}>{t('warrantyCoverage1')}</Text>
                    <Text color="#5C5C5C" size={6.5} style={{ lineHeight: lineScale(8.5), marginTop: scale(2) }}>{t('warrantyDesc')}</Text>
                </View>
                <View style={{ alignSelf: "stretch", backgroundColor: "#EBF2F9", borderRadius: 10, marginTop: scale(8), paddingHorizontal: scale(10), paddingTop: scale(8), paddingBottom: scale(8) }}>
                    <Text color={colors.textFourth} size={6.5} bold style={{ lineHeight: lineScale(8.5) }}>{typeof data.warrantyCoverage.title === 'object' ? rtl ? data.warrantyCoverage.title.ar : data.warrantyCoverage.title.en : data.warrantyCoverage.title}</Text>
                    <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{typeof data.warrantyCoverage.description === 'object' ? rtl ? data.warrantyCoverage.description.ar : data.warrantyCoverage.description.en : data.warrantyCoverage.description}</Text>
                </View>
            </View>
        );
    }
    return;
}

export default ProductWarranty;