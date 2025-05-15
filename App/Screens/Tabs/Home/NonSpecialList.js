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
import FastImage from 'react-native-fast-image';
import { cdnImage } from '../../../Utils/HelperFunctions';
import { RectButton } from 'react-native-gesture-handler';

const NonSpecialList = (props) => {
    const navigation = useNavigation();
    const { t, i18n } = useTranslation();
    const { rtl } = useSelector((state) => ({
        rtl: state.lang.rtl,
    }))
    const { data } = props;

    if (!data || data.length === 0) {
        return;
    }

    const renderRow = (item) => {
        return (
            <RectButton rippleColor="white" underlayColor={"white"} activeOpacity={0.8} onPress={() => {
                navigation.navigate("Search", { name: typeof item.name === 'object' ? rtl ? item.name.ar : item.name.en : item.name, bannerImage: item.cover, tags: item.id });
            }} style={{
                alignItems: 'center', justifyContent: 'center', width: scaledWidth(50)
            }}>
                {/* <Image source={{ uri: `${API_ENDPOINT}${item.image}` }} equalSize={11} resizeMode="contain" /> */}
                <View style={{ borderRadius: 20, overflow: "hidden" }}>
                    <FastImage source={{ uri: cdnImage(item.image, 75, scaledWidth(50)) }} style={{ width: scaledWidth(50), height: scaledWidth(50) }} resizeMode="cover" />
                </View>
                <View style={{
                    marginTop: scale(8), alignSelf: "stretch", alignItems: "center", justifyContent: "center", backgroundColor: "rgba(46, 124, 190, 0.1)",
                    borderRadius: 15, paddingVertical: scale(6), paddingHorizontal: scale(10)
                }}>
                    <Text bold size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{typeof item.name === 'object' ? rtl ? item.name.ar : item.name.en : item.name}</Text>
                </View>
            </RectButton>
        );
    }

    return (
        <View style={{ alignSelf: 'stretch' }}>
            <View style={{ alignSelf: 'stretch', marginTop: scale(12), borderTopColor: "#E9E9E9", borderTopWidth: 1, marginHorizontal: scale(20) }} />

            <View style={{ alignSelf: 'stretch', alignItems: 'center', marginHorizontal: scale(20), marginTop: scale(4), flexDirection: 'row' }}>
                <View style={{ flex: 1 }}>
                    <Text bold size={7}>{t('notSpecialCategory')}</Text>
                    <Text size={6.5} color={"#5C5C5C"} style={{ lineHeight: lineScale(7.5), marginTop: scale(4) }}>{t('groupOfCars')}</Text>
                </View>

                <RectButton rippleColor="white" underlayColor={"white"} activeOpacity={0.8} onPress={() => {
                    navigation.navigate("Category", { name: t('notSpecialCategory') });
                }} style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text color={colors.textSecondary} size={6}>{t('showAll')}</Text>
                    <View style={{ paddingHorizontal: scale(3) }} />
                    <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: colors.textSecondary, ...defaultStyles.circle(6) }}>
                        <Icon name="keyboard-arrow-left" type="MaterialIcons" color="white" reverse size={9} />
                    </View>
                </RectButton>
            </View>

            <View style={[{ alignSelf: 'stretch', height: scaledWidth(65) }, Platform.OS === 'ios' ? {} : { alignItems: "flex-start" }]}>
                <FlatList data={data} showsHorizontalScrollIndicator={false} horizontal={true} keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingEnd: scale(20), paddingStart: scale(20) }} style={{ flex: 1 }} renderItem={({ item }) => renderRow(item)}
                    ItemSeparatorComponent={<View style={{ marginHorizontal: scale(4) }} />} />
            </View>
        </View>
    );
}

export default NonSpecialList;