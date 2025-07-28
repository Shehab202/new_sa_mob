import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, TouchableOpacity, View } from 'react-native';
import Images from '../../../Assets/Images';
import { Empty, Header, Icon, Input, Text } from '../../../Components';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { scale } from '../../../Utils/responsiveUtils';
import BuyOrders from './BuyOrders';
import CategoryRow from './CategoryRow';
import CurrentOrders from './CurrentOrders';
import FinishedOrders from './FinishedOrders';
import VehicleSellRequests from './VehicleSellRequests';
import VehicleSpecialRequests from './VehicleSpecialRequests';

const MyOrders = (props) => {
    const { t, i18n } = useTranslation();
    const [activeTab, setActiveTab] = useState({ id: 1, name: t('buyOrders') });
    const listRef = useRef();

    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header titleBig={t('My ordersLong')} noBack notif />
            <View style={[{ alignSelf: 'stretch', marginBottom: scale(10) }, Platform.OS === 'ios' ? {} : { alignItems: "flex-start" }]}>
                <FlatList data={[{ id: 1, name: t('buyOrders') }, { id: 2, name: t('specialOrders') }, { id: 3, name: t('vehicleSellOrders') }]} showsHorizontalScrollIndicator={false}
                    horizontal={true} keyExtractor={(item) => item.id} ref={listRef}
                    contentContainerStyle={{ paddingEnd: scale(20), paddingStart: scale(20) }} renderItem={({ item }) => <CategoryRow item={item} activeId={activeTab.id} setActive={(tab) => {
                        setActiveTab(tab);
                        if (listRef.current) {
                            listRef.current.scrollToIndex({
                                index: tab.id - 1,
                                animated: true,
                                viewOffset: 0,
                                viewPosition: 0.5
                            });
                        }
                    }} />}
                    ItemSeparatorComponent={<View style={{ marginHorizontal: scale(4) }} />} />
            </View>
            <View style={{ flex: 1, display: activeTab.id === 1 ? "flex" : "none" }}>
                <BuyOrders />
            </View>
            <View style={{ flex: 1, display: activeTab.id === 2 ? "flex" : "none" }}>
                <VehicleSpecialRequests />
            </View>
            <View style={{ flex: 1, display: activeTab.id === 3 ? "flex" : "none" }}>
                <VehicleSellRequests />
            </View>
        </View>
    );
}

export default MyOrders;