import Clipboard from '@react-native-clipboard/clipboard';
import { StackActions } from '@react-navigation/native';
import moment from 'moment';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Button, Empty, Header, Icon, Image, Input, LottieLoading, Text } from '../../../Components';
import { getCarOrderDetailApi, getCarOrdersApi } from '../../../Utils/api';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { parsePagedQueryData } from '../../../Utils/HelperFunctions';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import ShowMessage from '../../../Utils/ShowMessage';

const OrderDetails = (props) => {
    const { t, i18n } = useTranslation();
    const { id } = props.route.params ?? {};
    const { rtl, oldVersion } = useSelector((state) => ({
        rtl: state.lang.rtl,
        oldVersion: state.network.oldVersion,
    }))
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState();
    const [error, setError] = useState(false);

    const getData = () => {
        setLoading(true);
        // console.log("ID::: ", id);
        getCarOrderDetailApi(id).then(res => {
            setData(res.data);
            console.log("RES DATA::: ", res.data);
            setLoading(false);
            setError(false);
        }).catch(error => {
            setError(true);
            ShowMessage(error, 'fail');
            setLoading(false);
        });
    }

    useEffect(() => {
        if (oldVersion) {
            props.navigation.dispatch(
                StackActions.replace("UpdateNeeded")
            );
            return;
        }
        getData();
    }, []);

    const renderVehicle = () => {
        return (
            <TouchableOpacity activeOpacity={0.8} onPress={() => {
                props.navigation.navigate("ProductDetails", { id: data.car.id });
            }} style={{
                borderWidth: 1, borderRadius: 20, borderColor: "#ECECEC", marginTop: scale(10),
                paddingHorizontal: scale(5), paddingVertical: scale(5), flexDirection: 'row', alignItems: "center"
            }}>
                <Image source={{ uri: `${data.car.image}` }} resizeMode="cover"
                    style={{ borderRadius: 15, overflow: "hidden", width: scaledWidth(38), height: scaledWidth(30) }} />
                <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(10) }}>
                    <Text bold size={7} style={{ lineHeight: lineScale(10) }}>{typeof data.car.name === 'object' ? rtl ? data.car.name.ar : data.car.name.en : data.car.name}</Text>
                    <View style={{ marginVertical: scale(4) }}>
                        <Text color={colors.textSecondary} size={7.5} bold style={{ lineHeight: lineScale(10) }}><Text color={colors.textSecondary} size={8.2} currency>{"SAR"}</Text> {`${parseInt(data.car.hasOffer ? data.car.priceAfterOffer : data.car.priceExchange)}`}</Text>
                        {data.car.hasOffer ? <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(8), textDecorationLine: 'line-through' }}><Text color={colors.textTriary} size={7.2} currency>{"SAR"}</Text> {`${parseInt(data.car.priceExchange)}`}</Text> : null}
                    </View>
                    {data.car.interiorColor && (data.car.interiorColor.code || data.car.interiorColor.code2) ? <View style={{ flexDirection: 'row' }}>
                        <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{`${t('color')}: `}</Text>
                        <View style={{ marginHorizontal: scale(2), width: scaledWidth(8), borderRadius: 20, overflow: "hidden", flexDirection: 'row', height: scaledHeight(1.7), marginTop: scale(2), borderColor: "#E9E9E9", borderWidth: 1 }}>
                            {data.car.interiorColor.code ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${data.car.interiorColor.code.includes('#') ? '' : '#'}${data.car.interiorColor.code}` }} /> : null}
                            <View style={{ borderRightWidth: 1, borderRightColor: "white", backgroundColor: "white" }} />
                            {data.car.interiorColor.code2 ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${data.car.interiorColor.code2.includes('#') ? '' : '#'}${data.car.interiorColor.code2}` }} /> : null}
                        </View>
                    </View> : null}
                </View>
            </TouchableOpacity>
        );
    }

    const renderManualPaymentInfo = () => {
        if (data.payment.manualPaymentInfo) {
            return (
                <View style={{ alignSelf: "stretch", marginTop: scale(8) }}>
                    <Text size={6.5} color="#141513" style={{ lineHeight: lineScale(8.5) }}>
                        {`${t('transfererName')} : ${data.payment.manualPaymentInfo.name}`}
                    </Text>
                    <Text size={6.5} color="#141513" style={{ lineHeight: lineScale(8.5) }}>
                        {`${t('The amount')}`} {":"} <Text color={"#141513"} size={7.2} currency>{"SAR"}</Text> {`${data.payment.manualPaymentInfo.price}`}
                    </Text>
                    <Text size={6.5} color="#141513" style={{ lineHeight: lineScale(8.5) }}>
                        {`${t('bankName')} : ${data.payment.manualPaymentInfo.bankName}`}
                    </Text>
                    <Text size={6.5} color="#141513" style={{ lineHeight: lineScale(8.5) }}>
                        {`${t('transferDate')} : ${moment(data.payment.manualPaymentInfo.transferDate).format('DD/MM/YYYY')}`}
                    </Text>
                    <Text size={6.5} color="#141513" style={{ lineHeight: lineScale(8.5) }}>
                        {`${t('Telephone number')} : ${data.payment.manualPaymentInfo.phone}`}
                    </Text>
                </View>
            );
        }
    }

    if (loading || error) {
        return (
            <View style={{
                flex: 1, backgroundColor: colors.statusBarPrimary
            }}>
                <Header title={t('orderDetails')} />

                <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: scale(10), alignItems: "center", justifyContent: "center" }}>
                    {loading ? <LottieLoading loading={true} /> : <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' }}>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('ui-error-happened')}</Text>
                        <Button title={t('ui-retry')} style={{ alignItems: "center", paddingHorizontal: scale(20), paddingBottom: scale(2), paddingTop: scale(2) }} radius={20}
                            backgroundColor={colors.buttonPrimary} color="white" onPress={() => {
                                getData();
                            }} />
                    </View>}
                </View>
            </View>
        );
    }

    const renderCancelReason = () => {
        if (data.cancelReason) {
            return (
                <View style={{ marginTop: scale(12), borderTopColor: "#E9E9E9", borderTopWidth: 1, paddingTop: scale(4) }}>
                    <Text bold color={colors.textSecondary} size={7}>{t('rejectReason')}</Text>
                    <Text size={6} style={{}}>{data.cancelReason}</Text>
                </View>
            );
        }
    }

    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header title={t('orderDetails')} />
            <View style={{ marginHorizontal: scale(20), alignSelf: "stretch" }}>
                <Text color={"#A5A5A5"} size={6} style={{ lineHeight: lineScale(8), }}>{moment(data.createdAt).format("DD/MM/YYYY - hh:mm A")}</Text>
                <Text bold color="white" size={7} style={{ lineHeight: lineScale(9), marginBottom: scale(2) }}>{`${t('orderNum')}: ${data.orderNumber}`}</Text>
                <View style={{
                    alignSelf: 'stretch', alignItems: 'center', justifyContent: "center", borderRadius: 15, marginTop: scale(4),
                    paddingTop: scale(6), paddingBottom: scale(4), backgroundColor: colors.buttonPrimary, marginBottom: scale(4)
                }}>
                    <Text size={6.5} color={"white"} style={{ lineHeight: lineScale(8.5), paddingHorizontal: scale(2), textAlign: 'center' }}>{typeof data.status.name === 'object' ? rtl ? data.status.name.ar : data.status.name.en : data.status.name}</Text>
                </View>
            </View>

            <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, marginTop: scale(12) }}>
                <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: scale(20), paddingBottom: scale(10) }} showsVerticalScrollIndicator={false}>
                    <Text bold size={7}>{t('deliveryMethod')}</Text>

                    <View style={{
                        alignSelf: "stretch", borderRadius: 20 + scale(6), paddingHorizontal: scale(4), marginTop: scale(5),
                        paddingVertical: scale(3), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                        backgroundColor: "#ECECEC",
                    }}>
                        <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(12) }}>
                            <Image source={data.shipment.deliveryMethod.id === 'HOME' ? Images.locGif : Images.buildingGif} equalSize={7.5} resizeMode="contain" />
                        </View>

                        <View style={{ flex: 1, paddingHorizontal: scale(8), justifyContent: "center", marginVertical: scale(4) }}>
                            <Text size={6.5} style={{ lineHeight: lineScale(8.5) }}>{typeof data.shipment.deliveryMethod.name === 'object' ? rtl ? data.shipment.deliveryMethod.name.ar : data.shipment.deliveryMethod.name.en : data.shipment.deliveryMethod.name}</Text>
                            {data.shipment.deliveryMethod.id === 'HOME' ? <Text size={6} color={colors.textSecondary} style={{ lineHeight: lineScale(8) }}>
                                {`${data.shipment.address.street} ${typeof data.shipment.address.region.name === 'object' ? rtl ? data.shipment.address.region.name.ar : data.shipment.address.region.name.en : data.shipment.address.region.name}${t('comma')} ${typeof data.shipment.address.city.name === 'object' ? rtl ? data.shipment.address.city.name.ar : data.shipment.address.city.name.en : data.shipment.address.city.name}${t('comma')} ${typeof data.shipment.address.country.name === 'object' ? rtl ? data.shipment.address.country.name.ar : data.shipment.address.country.name.en : data.shipment.address.country.name}`}
                            </Text> : null}
                        </View>
                    </View>

                    <View style={{
                        alignSelf: "stretch", borderRadius: 20 + scale(6), paddingHorizontal: scale(4), marginTop: scale(8),
                        paddingVertical: scale(3), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                        backgroundColor: "#ECECEC",
                    }}>
                        <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(12) }}>
                            <Image source={Images.card} equalSize={7.5} resizeMode="contain" />
                        </View>

                        <View style={{ flex: 1, paddingHorizontal: scale(8), justifyContent: "center", marginVertical: scale(4) }}>
                            <Text size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('Payment method')}</Text>
                            <Text size={6.5} color={colors.textSecondary} style={{ lineHeight: lineScale(8.5) }}>{typeof data.payment.method.name === 'object' ? rtl ? data.payment.method.name.ar : data.payment.method.name.en : data.payment.method.name}</Text>
                        </View>

                        {data.payment.method.type === 'AUTOMATIC' ? <Button title={t('paymentDetails')} size={6} color="white" elevation={2} onPress={() => {
                            props.navigation.navigate('AutomaticReceiptModal', { id: data.id, payment: data.payment, inOrderDetails: true });
                        }} backgroundColor={colors.buttonPrimary} style={{ borderWidth: 0, marginHorizontal: scale(6), paddingHorizontal: scale(12) }} radius={20} /> : null}
                    </View>

                    {renderManualPaymentInfo()}

                    {renderVehicle()}

                    {renderCancelReason()}
                </ScrollView>
                <View style={{
                    alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                    shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                    shadowColor: '#000000',
                    shadowRadius: 10,
                    shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                }}>
                    <View style={{ alignSelf: 'stretch', paddingTop: scale(12), paddingBottom: scale(6), paddingHorizontal: scale(20) }}>
                        <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('carAdvancePayment')}</Text>
                            <Text color="#717171" size={7} style={{ lineHeight: lineScale(9) }}><Text color={"#717171"} size={8.2} currency>{"SAR"}</Text> {`${parseInt(data.payment.carOrderAdvance)}`}</Text>
                        </View>

                        <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('remainingPrice')}</Text>
                            <Text color="#717171" size={7} style={{ lineHeight: lineScale(9) }}><Text color={"#717171"} size={8.2} currency>{"SAR"}</Text> {`${parseInt(data.payment.remainder)}`}</Text>
                        </View>

                        {data.payment.fastShipment ? <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('fastShipmentCost')}</Text>
                            <Text color="#717171" size={7} style={{ lineHeight: lineScale(9) }}><Text color={"#717171"} size={8.2} currency>{"SAR"}</Text> {`${parseInt(data.payment.fastShipment)}`}</Text>
                        </View> : null}

                        {data.payment.promocodeValue ? <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('discountValue')}</Text>
                            <Text color="#717171" size={7} style={{ lineHeight: lineScale(9) }}>{"-"} <Text color={"#717171"} size={8.2} currency>{"SAR"}</Text> {`${parseInt(data.payment.promocodeValue)}`}</Text>
                        </View> : null}

                        <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('Total Price')}</Text>
                            <Text color={colors.textSecondary} bold size={7} style={{ lineHeight: lineScale(9) }}><Text color={colors.textSecondary} size={8.2} currency>{"SAR"}</Text> {`${parseInt(data.payment.finalPrice)}`}</Text>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
}

export default OrderDetails;