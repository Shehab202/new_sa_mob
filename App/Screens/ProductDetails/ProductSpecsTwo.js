import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, Linking, Animated } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';

const ProductSpecsTwo = (props) => {
    const { t } = useTranslation();
    const { data } = props;
    const { rtl, company } = useSelector(state => ({
        rtl: state.lang.rtl,
        company: state.auth.company,
    }));

    const renderWhats = () => {
        return (
            <TouchableOpacity activeOpacity={0.8} onPress={() => {
                if (company.contactUs && company.contactUs.whatsapp) {
                    Linking.openURL(`whatsapp://send?phone=${company.contactUs.whatsapp}`);
                }
            }} style={{
                flexDirection: 'row', borderWidth: 1, borderColor: "#D8D8D8", backgroundColor: "rgba(39, 186, 50, 0.17)", borderRadius: 20 + scale(10),
                paddingHorizontal: scale(5), paddingVertical: scale(4), alignItems: "center", marginBottom: scale(10), marginTop: scale(10), marginHorizontal: scale(10),
            }}>
                <View style={{ backgroundColor: "white", alignItems: 'center', justifyContent: "center", ...defaultStyles.circle(12) }}>
                    <Image source={Images.whatsGif} equalSize={8} resizeMode="contain" />
                </View>
                <View style={{ flex: 1, paddingHorizontal: scale(10), justifyContent: "center" }}>
                    <Text color="#308612" size={6.5} style={{ lineHeight: lineScale(9) }}>{t('specsInfoSend')}</Text>
                </View>
                <Icon name="arrow-back-ios" type="MaterialIcons" color={"#308612"} size={8} reverse style={{ paddingHorizontal: scale(10) }} />
            </TouchableOpacity>
        );
    }

    let _all = null;
    if (data.additionalSpecifications && data.additionalSpecifications.length > 0) {
        _all = data.additionalSpecifications.map((item, index) => {
            return (
                <View style={{ alignSelf: "stretch", marginHorizontal: scale(14), flexDirection: 'row', alignItems: 'center', marginBottom: index === data.additionalSpecifications.length - 1 ? scale(6) : scale(2) }}>
                    <View style={{ backgroundColor: colors.textFourth, marginBottom: scale(2), ...defaultStyles.circle(1.5) }} />
                    <Text color={colors.textFourth} size={6.5} style={{ marginHorizontal: scale(6), lineHeight: lineScale(8.5) }}>{item ? typeof item.name === 'object' ? rtl ? item.name.ar : item.name.en : item.name : ''}</Text>
                </View>
            );
        });
    }
    return (
        <View style={{ alignSelf: 'stretch', marginHorizontal: scale(20), marginTop: scale(6) }}>
            <View style={{ alignSelf: 'stretch', alignItems: 'center' }}>
                <Image source={Images.specsTabGrad} width={10} height={6} />
                <Text color={colors.textSecondary} size={8} bold style={{ marginTop: -scale(25) }}>{t('additionalSpecs')}</Text>
                <Text color="#5C5C5C" size={6.5} style={{ lineHeight: lineScale(8.5), marginTop: scale(2) }}>{t('specsDesc')}</Text>
            </View>
            <View style={{ alignSelf: "stretch", backgroundColor: "#EBF2F9", borderRadius: 10, marginTop: scale(8) }}>
                {renderWhats()}
                {_all}
            </View>
        </View>
    );
}

export default ProductSpecsTwo;