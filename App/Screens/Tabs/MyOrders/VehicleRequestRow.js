import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Button, Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../../Components';
import { refresh } from '../../../Redux/list';
import { deleteCarOffersApi, deleteCarRequestApi, getAddressesListApi } from '../../../Utils/api';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { cdnImage, parseNum } from '../../../Utils/HelperFunctions';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import ShowMessage from '../../../Utils/ShowMessage';
import FastImage from 'react-native-fast-image';

const VehicleSellRequestRow = (props) => {
    const { t } = useTranslation();
    const { item, type } = props;
    const { rtl } = useSelector(state => ({
        rtl: state.lang.rtl,
    }))
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();

    const deleteVehicleSellRequest = () => {
        setLoading(true);
        deleteCarRequestApi(item.id, { cancelReason: "reason" }).then(res => {
            setLoading(false);
            dispatch(refresh([type === 'SELL' ? 'sellReqList' : type === 'BUY' ? 'buyReqList': 'importReqList']));
            ShowMessage(t('requestCancelled'), 'success');
        }).catch(error => {
            console.log("ERROR:::: ", error);
            ShowMessage(error, 'fail');
            setLoading(false);
        });
    }

    const renderPhotos = () => {
        if (item.images && item.images.length > 0) {
            let images = item.images.map((_image) => {
                return (
                    <View style={{ marginEnd: scale(6), marginTop: scale(6) }} key={_image}>
                        <FastImage source={{ uri: cdnImage(`${_image}`, 80, scaledWidth(25)), priority: FastImage.priority.high }} style={{ width: scaledWidth(25), height: scaledHeight(8.5), borderRadius: 12, overflow: 'hidden' }} resizeMode={"cover"} defaultSource={Images.logoDefaultSmall} />
                    </View>
                );
            });

            return (
                <View style={{ alignSelf: 'stretch', marginTop: scale(6) }}>
                    <Text bold size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('attachedPhotos')}</Text>
                    <View style={{ alignSelf: 'stretch', flexWrap: "wrap", flexDirection: 'row' }}>
                        {images}
                    </View>
                </View>
            );
        }
    }

    return (
        <View style={{
            alignSelf: 'stretch', borderRadius: 10, borderWidth: 1, borderColor: "#ECECEC",
            paddingHorizontal: scale(12), paddingVertical: scale(10)
        }}>
            <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: "space-between", alignItems: 'center' }}>
                <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('brand')}</Text>
                <Text color={colors.textFourth} size={6.5} style={{ flex: 1, textAlign: 'right', lineHeight: lineScale(8.5) }}>{typeof item.brand.name === 'object' ? rtl ? item.brand.name.ar : item.brand.name.en : item.brand.name}</Text>
            </View>
            {item.class ? <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: "space-between", alignItems: 'center' }}>
                <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('class')}</Text>
                <Text color={colors.textFourth} size={6.5} style={{ flex: 1, textAlign: 'right', lineHeight: lineScale(8.5) }}>{typeof item.class.name === 'object' ? rtl ? item.class.name.ar : item.class.name.en : item.class.name}</Text>
            </View> : null}
            {item.carType ? <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: "space-between", alignItems: 'center' }}>
                <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('carType')}</Text>
                <Text color={colors.textFourth} size={6.5} style={{ flex: 1, textAlign: 'right', lineHeight: lineScale(8.5) }}>{typeof item.carType.name === 'object' ? rtl ? item.carType.name.ar : item.carType.name.en : item.carType.name}</Text>
            </View> : null}
            {item.model ? <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: "space-between", alignItems: 'center' }}>
                <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('model')}</Text>
                <Text color={colors.textFourth} size={6.5} style={{ flex: 1, textAlign: 'right', lineHeight: lineScale(8.5) }}>{item.model}</Text>
            </View> : null}
            {item.structureType ? <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: "space-between", alignItems: 'center' }}>
                <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('structureType')}</Text>
                <Text color={colors.textFourth} size={6.5} style={{ flex: 1, textAlign: 'right', lineHeight: lineScale(8.5) }}>{typeof item.structureType.name === 'object' ? rtl ? item.structureType.name.ar : item.structureType.name.en : item.structureType.name}</Text>
            </View> : null}
            {item.carStatus ? <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: "space-between", alignItems: 'center' }}>
                <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('status')}</Text>
                <Text color={colors.textFourth} size={6.5} style={{ flex: 1, textAlign: 'right', lineHeight: lineScale(8.5) }}>{typeof item.carStatus.name === 'object' ? rtl ? item.carStatus.name.ar : item.carStatus.name.en : item.carStatus.name}</Text>
            </View> : null}
            {item.exteriorColor ? <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: "space-between", alignItems: 'center' }}>
                <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('extColor')}</Text>
                <Text color={colors.textFourth} size={6.5} style={{ flex: 1, textAlign: 'right', lineHeight: lineScale(8.5) }}>{typeof item.exteriorColor.name === 'object' ? rtl ? item.exteriorColor.name.ar : item.exteriorColor.name.en : item.exteriorColor.name}</Text>
            </View> : null}
            {item.interiorColor ? <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: "space-between", alignItems: 'center' }}>
                <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('inColor')}</Text>
                <Text color={colors.textFourth} size={6.5} style={{ flex: 1, textAlign: 'right', lineHeight: lineScale(8.5) }}>{typeof item.interiorColor.name === 'object' ? rtl ? item.interiorColor.name.ar : item.interiorColor.name.en : item.interiorColor.name}</Text>
            </View> : null}
            {item.location ? <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: "space-between", alignItems: 'center' }}>
                <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('carLocation')}</Text>
                <Text color={colors.textFourth} size={6.5} style={{ flex: 1, textAlign: 'right', lineHeight: lineScale(8.5) }}>{typeof item.location.name === 'object' ? rtl ? item.location.name.ar : item.location.name.en : item.location.name}</Text>
            </View> : null}
            {item.price ? <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: "space-between", alignItems: 'center' }}>
                <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('upperLimit')}</Text>
                <View>
                    <Text color={colors.textFourth} size={6.5} style={{ flex: 1, textAlign: 'right', lineHeight: lineScale(8.5) }}><Text color={colors.textFourth} size={7.2} currency>{"SAR"}</Text> {`${parseNum.format(item.price)}`}</Text>
                </View>
            </View> : null}
            <View style={{
                borderRadius: 20, flex: 1, backgroundColor: item.status.id === 'CANCELLED' ? "#EDEDED" : "rgba(123, 158, 188, 0.15)", marginTop: scale(6),
                paddingTop: scale(2), paddingBottom: scale(6), alignItems: 'center', justifyContent: 'center'
            }}>
                <Text color={item.status.id === 'CANCELLED' ? "#808080" : colors.textSecondary} size={6.5}>{item.status.name}</Text>
            </View>

            <View style={{ borderTopWidth: 1, borderTopColor: "#EFEFEF", marginTop: scale(8), paddingTop: scale(6) }}>
                <View style={{ alignSelf: 'stretch', alignItems: 'center', flexDirection: 'row', justifyContent: "space-between" }}>
                    <Text bold size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('details')}</Text>
                    {/* {item.status.id === 'CANCELLED' ? null : <TouchableOpacity style={{
                        borderRadius: 20, paddingHorizontal: scale(12), backgroundColor: colors.textSecondary,
                        alignItems: 'center', justifyContent: 'center', paddingTop: scale(6)
                    }} activeOpacity={0.8} onPress={() => {
                        deleteVehicleSellRequest();
                    }}>
                        {loading ? <ActivityIndicator color={"white"} size={responsiveFontSize(9)} style={{ paddingBottom: scale(4) }} /> : <Text color={"white"} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('Cancelling order')}</Text>}
                    </TouchableOpacity>} */}
                </View>

                <View style={{ alignSelf: 'stretch', marginTop: scale(6) }}>
                    <Text size={6} style={{ lineHeight: lineScale(8) }}>{item.description}</Text>
                </View>

                {renderPhotos()}
            </View>
        </View>
    );
}

export default VehicleSellRequestRow;