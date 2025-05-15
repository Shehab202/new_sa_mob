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
import ShowMessage from '../../../Utils/ShowMessage';

const CarBrandList = (props) => {
    const navigation = useNavigation();
    const { t, i18n } = useTranslation();
    const { data } = props;

    const onDisplayNotification = async () => {
        // Request permissions (required for iOS)
        await notifee.requestPermission()

        // Create a channel (required for Android)
        const channelId = await notifee.createChannel({
            id: 'default1',
            name: 'Default Channel',
        });

        // Display a notification
        await notifee.displayNotification({
            title: 'Notification Title',
            body: 'Main body content of the notification',
            android: {
                channelId,
                smallIcon: 'ic_notification', // optional, defaults to 'ic_launcher'.
                // pressAction is needed if you want the notification to open the app when pressed
            },
        });
    }

    if (!data || data.length === 0) {
        return;
    }

    const renderRow = (item) => {
        return (
            <RectButton underlayColor={"rgba(0,0,0,0.9)"} onPress={() => {
                navigation.navigate("Search", { name: item.name, brandImage: item.image, brandId: item.id });
                // onDisplayNotification();
            }} style={{
                alignItems: 'center', justifyContent: 'center', paddingVertical: scale(12),
                backgroundColor: "white", borderRadius: 10, borderWidth: 1, borderColor: "#ECECEC", width: scaledWidth(28)
            }}>
                <FastImage source={{ uri: cdnImage(`${item.image}`, 75, scaledWidth(40)) }} style={{ width: scaledWidth(14), height: scaledWidth(14) }} resizeMode="contain" defaultSource={Images.logoDefaultSmall} />
            </RectButton>
        );
    }

    return (
        <View style={{ alignSelf: 'stretch' }}>
            <View style={{ alignSelf: 'stretch', marginTop: scale(12), borderTopColor: "#E9E9E9", borderTopWidth: 1, marginHorizontal: scale(20) }} />

            <View style={{ alignSelf: 'stretch', alignItems: 'center', marginHorizontal: scale(20), marginTop: scale(4), flexDirection: 'row' }}>
                <View style={{ flex: 1 }}>
                    <Text bold size={7}>{t('browseBasedOnBrand')}</Text>
                    <Text size={6.5} color={"#5C5C5C"} style={{ lineHeight: lineScale(7.5), marginTop: scale(4) }}>{t('groupOfCars')}</Text>
                </View>

                <RectButton underlayColor={"white"} rippleColor="white" onPress={() => {
                    navigation.navigate("Brands", { name: t('brands') });
                }} style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text color={colors.textSecondary} size={6}>{t('showAll')}</Text>
                    <View style={{ paddingHorizontal: scale(3) }} />
                    <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: colors.textSecondary, ...defaultStyles.circle(6) }}>
                        <Icon name="keyboard-arrow-left" type="MaterialIcons" color="white" reverse size={9} />
                    </View>
                </RectButton>
            </View>

            <View style={[{ alignSelf: 'stretch', marginTop: scale(6), height: scaledHeight(9) }, Platform.OS === 'ios' ? {} : { alignItems: "flex-start" }]}>
                <FlatList data={data} showsHorizontalScrollIndicator={false} horizontal={true} keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingEnd: scale(20), paddingStart: scale(20) }} style={{ flex: 1 }} renderItem={({ item }) => renderRow(item)}
                    ItemSeparatorComponent={<View style={{ marginHorizontal: scale(4) }} />} />
            </View>
        </View>
    );
}

export default CarBrandList;