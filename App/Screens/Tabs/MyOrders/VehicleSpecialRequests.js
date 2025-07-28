import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, TouchableOpacity, View } from 'react-native';
import Images from '../../../Assets/Images';
import { Empty, Header, Icon, Input, Text } from '../../../Components';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { scale } from '../../../Utils/responsiveUtils';
import CurrentOrders from './CurrentOrders';
import FinishedOrders from './FinishedOrders';
import VehicleBuyRequests from './VehicleBuyRequests';
import VehicleImportRequests from './VehicleImportRequests';

const VehicleSpecialRequests = (props) => {
    const { t, i18n } = useTranslation();
    const [isBuy, setIsBuy] = useState(true);
    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "space-between", flexDirection: 'row', paddingHorizontal: scale(20) }}>
                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    isBuy ? null : setIsBuy(true);
                }} style={{
                    flex: 1, alignItems: "center", justifyContent: 'center', borderRadius: 20, backgroundColor: isBuy ? colors.buttonPrimary : colors.whiteOpacity,
                    paddingBottom: scale(5), paddingTop: scale(Platform.OS === 'ios' ? 5 : 2),
                }}>
                    <Text color={isBuy ? "white" : "#C0C0C0"} size={6.5}>{t('buyRequest1')}</Text>
                </TouchableOpacity>
                <View style={{ marginHorizontal: scale(3) }} />
                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    !isBuy ? null : setIsBuy(false);
                }} style={{
                    flex: 1, alignItems: "center", justifyContent: 'center', borderRadius: 20, backgroundColor: !isBuy ? colors.buttonPrimary : colors.whiteOpacity,
                    paddingBottom: scale(5), paddingTop: scale(Platform.OS === 'ios' ? 5 : 2),
                }}>
                    <Text color={isBuy ? "#C0C0C0" : "white"} size={6.5}>{t('importRequest1')}</Text>
                </TouchableOpacity>
            </View>

            <View style={{ flex: 1, display: isBuy ? "flex" : "none" }}>
                <VehicleBuyRequests />
            </View>
            <View style={{ flex: 1, display: !isBuy ? "flex" : "none" }}>
                <VehicleImportRequests />
            </View>
        </View>
    );
}

export default VehicleSpecialRequests;