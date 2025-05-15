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
import CarProductItem from '../../../Components/CarProductItem';
import { RectButton } from 'react-native-gesture-handler';

const InteriorColorList = (props) => {
    const navigation = useNavigation();
    const { t, i18n } = useTranslation();
    const { data } = props;

    if (!data || data.length === 0) {
        return;
    }

    return (
        <View style={{ alignSelf: 'stretch' }}>
            <View style={{ alignSelf: 'stretch', marginTop: scale(12), borderTopColor: "#E9E9E9", borderTopWidth: 1, marginHorizontal: scale(20) }} />

            <View style={{ alignSelf: 'stretch', alignItems: 'center', marginHorizontal: scale(20), marginTop: scale(4), flexDirection: 'row' }}>
                <View style={{ flex: 1 }}>
                    <Text bold size={7}>{t('interiorColorOffers')}</Text>
                    <Text size={6.5} color={"#5C5C5C"} style={{ lineHeight: lineScale(7.5), marginTop: scale(4) }}>{t('groupOfCars')}</Text>
                </View>

                <RectButton underlayColor={"white"} rippleColor="white" onPress={() => {
                    navigation.navigate("Search", { name: t('interiorColorOffers'), filterByFlag: "interiorColorDeals" });
                }} style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text color={colors.textSecondary} size={6}>{t('showAll')}</Text>
                    <View style={{ paddingHorizontal: scale(3) }} />
                    <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: colors.textSecondary, ...defaultStyles.circle(6) }}>
                        <Icon name="keyboard-arrow-left" type="MaterialIcons" color="white" reverse size={9} />
                    </View>
                </RectButton>
            </View>

            <View style={[{ alignSelf: 'stretch', marginTop: scale(6), height: scaledHeight(35) }, Platform.OS === 'ios' ? {} : { alignItems: "flex-start" }]}>
                <FlatList data={data} showsHorizontalScrollIndicator={false} horizontal={true} keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingEnd: scale(20), paddingStart: scale(20) }} style={{ flex: 1 }} renderItem={({ item }) => <CarProductItem data={item} homeItem expand showColors />}
                    ItemSeparatorComponent={<View style={{ marginHorizontal: scale(4) }} />} />
            </View>
        </View>
    );
}

export default InteriorColorList;