import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, TouchableOpacity, View } from 'react-native';
import Images from '../../../Assets/Images';
import { Empty, Header, Icon, Input, Text } from '../../../Components';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { scale } from '../../../Utils/responsiveUtils';

const MyOrders = (props) => {
    const { t, i18n } = useTranslation();
    const [isCurrent, setIsCurrent] = useState(true);
    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header titleBig={t('My ordersLong')} noBack navigation={props.navigation} />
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
                        // setSearchText(text);
                    }} />
                <View style={{ marginHorizontal: scale(3) }} />
                <TouchableOpacity style={{
                    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.textSecondary,
                    ...defaultStyles.circle(10)
                }} activeOpacity={0.8} onPress={() => {

                }}>
                    <Icon name="filter" type="FontAwesome" color="white" size={10} />
                </TouchableOpacity>
            </View>

            <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, marginTop: scale(12), paddingHorizontal: scale(20) }}>
                <Text bold size={7} style={{ marginTop: scale(2) }}>{t('allOrders')}</Text>
                <FlatList data={[]} style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
                    ListEmptyComponent={<Empty image={Images.emptyOrders} text={t('noOrdersFound')} subText={t('browseCarToAddOrders')} />} />
            </View>
        </View>
    );
}

export default MyOrders;