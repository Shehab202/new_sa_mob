import React from "react";
import { useTranslation } from "react-i18next";
import { Platform, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import Images from "../../../Assets/Images";
import { Text, Image, Icon, Button } from '../../../Components';
import colors from "../../../Utils/colors";
import defaultStyles from "../../../Utils/defaultStyles";
import { lineScale, scale, scaledHeight, scaledWidth } from "../../../Utils/responsiveUtils";
import { StackActions } from '@react-navigation/native';
import { useDispatch, useSelector } from "react-redux";
import { refresh } from "../../../Redux/list";
import { clearCart } from "../../../Redux/cart";
import Clipboard from "@react-native-clipboard/clipboard";
import ShowMessage from "../../../Utils/ShowMessage";
import { parseNum } from "../../../Utils/HelperFunctions";

const AutomaticReceiptModal = (props) => {
    const { t, i18n } = useTranslation();
    const { id, inOrderDetails, payment } = props.route.params || {};
    const { rtl } = useSelector((state) => ({
        rtl: state.lang.rtl,
    }));
    const dispatch = useDispatch();

    return (
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.7)" }}>
            <TouchableWithoutFeedback style={{ flex: 1 }} onPress={() => {
                if (!inOrderDetails) {
                    dispatch(refresh('orderList'));
                    clearCart();
                }
                props.navigation.pop(inOrderDetails ? 1 : 2);
            }}>

                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                        backgroundColor: "white", borderRadius: 25, alignSelf: 'stretch', marginHorizontal: scale(20)
                    }}>
                        <TouchableOpacity style={{
                            alignItems: 'center', justifyContent: 'center', position: 'absolute',
                            top: scale(8), right: !rtl ? undefined : scale(8), left: !rtl ? scale(8) : undefined, backgroundColor: "#EDEDED", zIndex: 401, ...defaultStyles.circle(8),
                        }} activeOpacity={0.8} onPress={() => {
                            if (!inOrderDetails) {
                                dispatch(refresh('orderList'));
                                clearCart();
                            }
                            props.navigation.pop(inOrderDetails ? 1 : 2);
                        }}>
                            <Icon name="close" type="Ionicons" color={"#919BA9"} size={10} />
                        </TouchableOpacity>
                        <View style={{ alignSelf: 'stretch', paddingBottom: scale(10), paddingTop: scale(6), paddingHorizontal: scale(15) }}>
                            <View style={{ alignSelf: "stretch", alignItems: rtl ? "flex-start" : "flex-end" }}>
                                <Image source={Images.logoWithTextBlackImg} width={55} height={9} />
                            </View>
                            <Text size={9} bold style={{ lineHeight: lineScale(11) }}>{t('carAdvancePayment')}</Text>
                            <Text size={7} color="#636270" style={{ lineHeight: lineScale(10) }}>{t('automaticPaymentMsg')}</Text>

                            <View style={{ alignSelf: 'stretch', alignItems: 'center', marginTop: scale(6), flexDirection: 'row' }}>
                                <View style={{
                                    alignSelf: 'stretch', backgroundColor: "rgba(46, 124, 190, 0.11)", borderRadius: 15, flex: 1,
                                    paddingTop: scale(4), paddingBottom: scale(6), paddingHorizontal: scale(10), flexDirection: 'row', alignItems: 'center'
                                }}>
                                    <View style={{ flex: 1, alignSelf: 'stretch', }}>
                                        <Text size={8}>{t('sadadNo')}</Text>
                                        <Text color={colors.textSecondary} size={10} bold style={{ lineHeight: lineScale(12) }}>{payment.checkoutId}</Text>
                                    </View>
                                    <TouchableOpacity style={{ alignItems: 'center', alignSelf: 'stretch', justifyContent: "center" }} activeOpacity={0.8} onPress={() => {
                                        Clipboard.setString(`${payment.checkoutId}`);
                                        ShowMessage(t('doneCopy'), 'info');
                                    }}>
                                        <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: "white", borderWidth: 1, borderColor: "rgba(46, 124, 190, 0.22)", ...defaultStyles.circle(9) }}>
                                            <Image source={Images.copyImg} equalSize={5} />
                                        </View>
                                        <Text size={6} style={{ lineHeight: lineScale(8) }}>{t('copy')}</Text>
                                    </TouchableOpacity>
                                </View>
                                <View style={{ width: scaledWidth(2) }} />
                                <View style={{
                                    alignSelf: 'stretch', backgroundColor: "rgba(46, 124, 190, 0.11)", borderRadius: 15, justifyContent: 'center',
                                    paddingTop: scale(4), paddingBottom: scale(6), paddingHorizontal: scale(25), alignItems: 'center'
                                }}>
                                    <Text size={7.5}>{t('The amount')}</Text>
                                    <Text size={8} bold style={{ lineHeight: lineScale(11) }}><Text size={10} currency>{"SAR"}</Text> {`${parseNum.format(parseInt(payment.carOrderAdvance))}`}</Text>
                                </View>
                            </View>

                            <View style={{ borderTopColor: "#E6E6E6", borderTopWidth: 2, alignSelf: 'stretch', marginTop: scale(10), paddingTop: scale(2) }}>
                                <Text size={7.5}>{`${t('fawtarNum')}: 902`}</Text>
                                <View style={{ alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center' }}>
                                    <Text size={7.5} style={{ lineHeight: lineScale(9.5) }}>{`${t('serviceProvider')}: ${t('goPay')}`}</Text>
                                    <Image source={Images.goPayImg} width={20} height={2} />
                                </View>
                            </View>
                        </View>

                        {inOrderDetails ? null :
                            <Button title={t('orderDetails')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                                style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(15), marginBottom: scale(12) }} onPress={() => {
                                    dispatch(refresh('orderList'));
                                    clearCart();
                                    props.navigation.dispatch(
                                        StackActions.replace('OrderDetails', { id: id })
                                    );
                                    // props.navigation.navigate('Cart', { insideNav: true });
                                    // props.navigation.navigate('AppScreenNavigation', {
                                    //     screen: 'OrderDetails',
                                    //     params: { id: id },
                                    //     initial: false,
                                    // })
                                }} />
                        }
                    </TouchableOpacity>
                </View>
            </TouchableWithoutFeedback>
        </View>
    );
}

export default AutomaticReceiptModal;