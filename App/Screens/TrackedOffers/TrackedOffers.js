import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { getAddressesListApi } from '../../Utils/api';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import ShowMessage from '../../Utils/ShowMessage';
import TrackedCarsList from './TrackedCarsList';
import TrackedRequestsList from './TrackedRequestsList';

const TrackedOffers = (props) => {
    const { t } = useTranslation();
    const [choice, setChoice] = useState("CARS");

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={t('trackOffers')} />
            <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: scale(20) }}>
                <TouchableOpacity activeOpacity={0.8} style={{
                    flex: 1, alignItems: "center", justifyContent: "center", borderRadius: 20,
                    paddingTop: scale(6), paddingBottom: scale(4), backgroundColor: choice === "CARS" ? colors.buttonPrimary : "rgba(255, 255, 255, 0.1)"
                }} onPress={() => {
                    setChoice("CARS");
                }}>
                    <Text size={7} color={choice === "CARS" ? "white" : "#C0C0C0"} style={{ lineHeight: lineScale(9) }}>{t('trackedCars')}</Text>
                </TouchableOpacity>
                <View style={{ marginHorizontal: scale(2) }} />
                <TouchableOpacity activeOpacity={0.8} style={{
                    flex: 1, alignItems: "center", justifyContent: "center", borderRadius: 20,
                    paddingTop: scale(6), paddingBottom: scale(4), backgroundColor: choice === "REQUESTS" ? colors.buttonPrimary : "rgba(255, 255, 255, 0.1)"
                }} onPress={() => {
                    setChoice("REQUESTS");
                }}>
                    <Text size={7} color={choice === "REQUESTS" ? "white" : "#C0C0C0"} style={{ lineHeight: lineScale(9) }}>{t('followOffersRequests')}</Text>
                </TouchableOpacity>
            </View>

            <View style={{ flex: 1, display: choice === "CARS" ? "flex" : "none" }}>
                <TrackedCarsList />
            </View>
            <View style={{ flex: 1, display: choice === "REQUESTS" ? "flex" : "none" }}>
                <TrackedRequestsList />
            </View>
        </View>
    );
}

export default TrackedOffers;