import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, ImageBackground, Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import { Header, Icon, Image, Text } from '../../../Components';
import { TabButton } from '../../../Navigation/TabButton';
import colors from '../../../Utils/colors';
import { useSelector } from 'react-redux';
import { API_ENDPOINT } from '../../../configs';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import defaultStyles from '../../../Utils/defaultStyles';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { cdnImage, goToRefrernce } from '../../../Utils/HelperFunctions';
import FastImage from 'react-native-fast-image';
import { RectButton } from 'react-native-gesture-handler';

const BenefitsList = (props) => {
    const navigation = useNavigation();
    const { t, i18n } = useTranslation();
    const { rtl } = useSelector(state => ({
        rtl: state.lang.rtl,
    }))
    const { data } = props;

    const renderRow = (item) => {
        // return (
        //     <View style={{
        //         paddingHorizontal: scale(20), alignItems: 'center', justifyContent: 'center', paddingVertical: scale(12),
        //         backgroundColor: "rgba(46, 124, 190, 0.15)", borderRadius: 20, width: scaledWidth(60), paddingTop: scale(16)
        //     }}>
        //         <Image source={item.image} equalSize={12} resizeMode="contain" />
        //         <Text bold size={7} style={{ lineHeight: lineScale(9), marginTop: scale(4) }}>{item.text}</Text>
        //         <Text style={{ textAlign: 'center', marginTop: scale(4), lineHeight: lineScale(7) }} size={6} color={colors.textFourth}>{item.subText}</Text>
        //     </View>
        // );
        return (
            <RectButton underlayColor={"white"} rippleColor={"white"} enabled={!item.referenceType || item?.referenceType.id === "NONE" ? false : true}
                style={{ }} onPress={() => {
                    goToRefrernce(item, navigation);
                }}>
                <View style={{ width: scaledWidth(60), height: scaledHeight(18), borderRadius: 20, overflow: "hidden" }}>
                    <FastImage source={{ uri: cdnImage(`${item.image}`, 80, scaledWidth(60)) }} resizeMode="cover" style={{ flex: 1, height: scaledHeight(18) }} />
                </View>
            </RectButton>
        );
    }

    if (!data || data.length === 0) {
        return;
    }

    return (
        <View style={{ alignSelf: 'stretch' }}>
            <View style={{ alignSelf: 'stretch', marginTop: scale(12), borderTopColor: "#E9E9E9", borderTopWidth: 1, marginHorizontal: scale(20) }} />

            <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: "space-between", marginHorizontal: scale(20) }}>
                {/* <Image source={Images.sparkle} equalSize={6} resizeMode="contain" /> */}
                <View style={{ flex: 1, marginTop: scale(2) }}>
                    <Text size={7.5} bold style={{ textAlign: "center" }}>{t('importBenefit')}</Text>
                </View>
                {/* <Image source={Images.sparkle} equalSize={6} style={{ transform: [{ scaleX: -1 }] }} resizeMode="contain" /> */}
            </View>
            <View style={[{ alignSelf: 'stretch', marginTop: scale(8), height: scaledHeight(19) }, Platform.OS === 'ios' ? {} : { alignItems: "flex-start" }]}>
                <FlatList data={data} showsHorizontalScrollIndicator={false} horizontal={true} keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingEnd: scale(20), paddingStart: scale(20) }} renderItem={({ item }) => renderRow(item)}
                    ItemSeparatorComponent={<View style={{ marginHorizontal: scale(4) }} />} />
            </View>
        </View>
    );
}

export default BenefitsList;