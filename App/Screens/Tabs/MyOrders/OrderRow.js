import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Empty, Header, Icon, Input, LottieLoading, Text } from '../../../Components';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { parseNum, parsePagedQueryData } from '../../../Utils/HelperFunctions';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';

const OrderRow = (props) => {
    const { t, i18n } = useTranslation();
    const { data } = props;
    const navigation = useNavigation();
    const { rtl } = useSelector(state => ({
        rtl: state.lang.rtl,
    }));

    return (
        <TouchableOpacity activeOpacity={0.8} style={{
            borderWidth: 1, borderColor: "#ECECEC", alignSelf: 'stretch',
            borderRadius: 15, paddingHorizontal: scale(8), paddingVertical: scale(6)
        }} onPress={() => {
            navigation.navigate('OrderDetails', { id: data.id });
        }}>
            <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(8), }}>{moment(data.createdAt).format("DD/MM/YYYY - hh:mm A")}</Text>
            <Text bold size={7} style={{ lineHeight: lineScale(9), marginBottom: scale(2) }}>{`${t('orderNum')}: ${data.orderNumber}`}</Text>
            <Text color={colors.textSecondary} bold size={7.5} style={{ lineHeight: lineScale(9.5) }}><Text color={colors.textSecondary} size={8.2} currency>{"SAR"}</Text> {`${parseNum.format(parseInt(data.payment.finalPrice))}`}</Text>

            <View style={{
                alignSelf: "flex-start", alignItems: 'center', justifyContent: "center", borderRadius: 15, marginTop: scale(4),
                paddingVertical: scale(4), backgroundColor: (data.type.id).includes("IMPORT") ? "#EFEFEF" : "#EFF3F7", paddingHorizontal: scale(20)
            }}>
                <Text size={6} color={(data.type.id).includes("IMPORT") ? "#636270" : colors.buttonPrimary} style={{ lineHeight: lineScale(8) }}>{typeof data.type.name === 'object' ? rtl ? data.type.name.ar : data.type.name.en : data.type.name}</Text>
            </View>

            <View style={{
                alignSelf: 'stretch', alignItems: 'center', justifyContent: "center", borderRadius: 15, marginTop: scale(6),
                paddingVertical: scale(4), backgroundColor: "rgba(123, 158, 188, 0.15)", marginBottom: scale(4)
            }}>
                <Text size={6} color={colors.textSecondary} style={{ lineHeight: lineScale(8) }}>{typeof data.status.name === 'object' ? rtl ? data.status.name.ar : data.status.name.en : data.status.name}</Text>
            </View>
        </TouchableOpacity>
    );
}

export default OrderRow;