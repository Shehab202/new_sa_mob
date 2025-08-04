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
import { useNavigation } from '@react-navigation/native';

const BuyOrders = (props) => {
    const { t, i18n } = useTranslation();
    const navigation = useNavigation();
    const [isCurrent, setIsCurrent] = useState(true);
    const [searchText, setSearchText] = useState('');
    const [type, setType] = useState({ name: t('allOrders'), id: 1, value: "" });
    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "space-between", flexDirection: 'row', paddingHorizontal: scale(20) }}>
                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    isCurrent ? null : setIsCurrent(true);
                }} style={{
                    flex: 1, alignItems: "center", justifyContent: 'center', borderRadius: 20, backgroundColor: isCurrent ? colors.buttonPrimary : colors.whiteOpacity,
                    paddingBottom: scale(5), paddingTop: scale(Platform.OS === 'ios' ? 5 : 2),
                }}>
                    <Text color={isCurrent ? "white" : "#C0C0C0"} size={6.5}>{t('myCurrentOrders')}</Text>
                </TouchableOpacity>
                <View style={{ marginHorizontal: scale(3) }} />
                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    !isCurrent ? null : setIsCurrent(false);
                }} style={{
                    flex: 1, alignItems: "center", justifyContent: 'center', borderRadius: 20, backgroundColor: !isCurrent ? colors.buttonPrimary : colors.whiteOpacity,
                    paddingBottom: scale(5), paddingTop: scale(Platform.OS === 'ios' ? 5 : 2),
                }}>
                    <Text color={isCurrent ? "#C0C0C0" : "white"} size={6.5}>{t('myFinishedOrders')}</Text>
                </TouchableOpacity>
            </View>

            <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "space-between", flexDirection: 'row', paddingHorizontal: scale(20), paddingTop: scale(10) }}>
                <Input containerStyle={{ flex: 1 }} placeholder={t('searchWithOrderId')} inputStyle={{
                    backgroundColor: colors.whiteOpacity, borderWidth: 1, borderColor: 'rgba(223, 223, 223, 0.2)', borderRadius: 20,
                    paddingHorizontal: scale(8)
                }} startIcon={<Icon name="search" type="Feather" color="white" size={10} />}
                    onChangeText={(text) => {
                        setSearchText(text);
                    }} />
                {isCurrent ? <View style={{ marginHorizontal: scale(3) }} /> : null}
                {isCurrent ? <TouchableOpacity style={{
                    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.textSecondary,
                    ...defaultStyles.circle(9)
                }} activeOpacity={0.8} onPress={() => {
                    navigation.navigate('FilterOrderModal', {
                        arrange: type, onApply: (type) => {
                            setType(type);
                        }
                    })
                }}>
                    <Icon name="filter" type="FontAwesome" color="white" size={10} />
                </TouchableOpacity> : null}
            </View>

            <View style={{ flex: 1, display: isCurrent ? "flex" : "none" }}>
                <CurrentOrders text={searchText} type={type} />
            </View>
            <View style={{ flex: 1, display: !isCurrent ? "flex" : "none" }}>
                <FinishedOrders text={searchText} />
            </View>
        </View>
    );
}

export default BuyOrders;