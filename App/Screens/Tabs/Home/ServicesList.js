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
import notifee, { EventType } from "@notifee/react-native";
import FastImage from 'react-native-fast-image';
import { cdnImage } from '../../../Utils/HelperFunctions';
import { RectButton } from 'react-native-gesture-handler';

const ServicesList = (props) => {
    const navigation = useNavigation();
    const { t, i18n } = useTranslation();
    const { token } = useSelector((state) => ({
        token: state.auth.token,
    }));
    const { data } = props;

    if (!data || data.length === 0) {
        return;
    }

    const renderRow = (item) => {
        return (
            <RectButton rippleColor="#EBEBEB" underlayColor={"#EBEBEB"} activeOpacity={0.8} onPress={() => {
                if (item.active) {
                    if (!token) {
                        navigation.navigate('LoginModal');
                        return;
                    }
                    navigation.navigate('ServiceRequestModal', { serviceType: item.id, title: t('carRentalRequest') });
                    return;
                }
                navigation.navigate('ServiceUnavailableModal');
            }} style={{ alignSelf: "stretch", alignItems: "center", minWidth: scaledWidth(20) }}>
                <FastImage source={{ uri: cdnImage(item.image, 80) }} style={{ width: scaledWidth(18), height: scaledWidth(18) }} resizeMode="contain" />
                <Text size={6}>{item.name}</Text>
            </RectButton>
        );
    }

    return (
        <View style={{
            alignSelf: 'stretch', backgroundColor: "#EBEBEB", borderRadius: 20,
            marginTop: scale(14), paddingBottom: scale(10), paddingTop: scale(10)
        }}>
            <Text bold size={7} style={{ lineHeight: lineScale(9), paddingHorizontal: scale(20) }}>{t('extraServices')}</Text>
            <View style={[{ alignSelf: 'stretch', marginTop: scale(6), height: scaledHeight(12) }, Platform.OS === 'ios' ? {} : { alignItems: "flex-start" }]}>
                <FlatList data={data} showsHorizontalScrollIndicator={false} horizontal={true} keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingEnd: scale(20), paddingStart: scale(20) }} style={{ flex: 1 }} renderItem={({ item }) => renderRow(item)}
                    ItemSeparatorComponent={<View style={{ marginHorizontal: scale(4) }} />} />
            </View>
        </View>
    );
}

export default ServicesList;