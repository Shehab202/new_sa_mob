import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Button, Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Text } from '../../../Components';
import { API_ENDPOINT, PHONE_REG_EXP } from '../../../configs';
import { clearCart, modifyCart, setPaymentMethod } from '../../../Redux/cart';
import { refresh } from '../../../Redux/list';
import { addCarToCartApi, createCarOrderApi, getCarForCartApi } from '../../../Utils/api';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { cdnImage, parseNum } from '../../../Utils/HelperFunctions';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import ShowMessage from '../../../Utils/ShowMessage';
import DiscountInput from './DiscountInput';
import PaymentMethods from './PaymentMethods';
import Receipt from './Receipt';

const Cart = (props) => {
    const { t, i18n } = useTranslation();
    const { insideNav } = props.route.params || {};
    const { cartData, cartOptions, rtl, paymentMethod, company } = useSelector(state => ({
        cartData: state.cart.cartDetails,
        cartOptions: state.cart.cartOptions,
        rtl: state.lang.rtl,
        paymentMethod: state.cart.paymentMethod,
        company: state.auth.company,
    }));
    const [expressActivated, setExpressActivated] = useState(false);
    const [promoCode, setPromoCode] = useState('');
    const [promoCodeLoading, setPromoCodeLoading] = useState(false);
    const [deliveryType, setDeliveryType] = useState('HOME');
    const [address, setAddress] = useState();
    // const [cartData, setCartData] = useState();
    // const [cartOptions, setCartOptions] = useState();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const [loadingOrder, setLoadingOrder] = useState(false);
    const [keybaordShow, setKeybaordShow] = useState(false);
    const [notes, setNotes] = useState('');
    const [documents, setDocuments] = useState();
    const [addons, setAddons] = useState(cartOptions && cartOptions.addons ? cartOptions.addons ?? [] : []);

    const dispatch = useDispatch();

    useEffect(() => {
        let subShow = null;
        let subHide = null;
        if (Platform.OS === 'ios') {
            subShow = Keyboard.addListener('keyboardDidShow', (e) => {
                setKeybaordShow(true);
            });
            subHide = Keyboard.addListener('keyboardDidHide', (e) => {
                setKeybaordShow(false);
            });
        }
        return () => {
            if (Platform.OS === 'ios') {
                subShow.remove();
                subHide.remove();
            }
        }
    }, []);

    useEffect(() => {
        if (cartData.car) {
            editCart();
        }
    }, [expressActivated, promoCode, addons]);

    const editCart = async () => {
        let body = { car: cartData.car.id };
        if (expressActivated) {
            body.fastShipment = true;
        }
        else {
            body.fastShipment = false;
        }
        if (promoCode) {
            setPromoCodeLoading(true);
            body.promocode = promoCode;
        }
        else {
            if (cartOptions.promocode)
                setPromoCodeLoading(true);
            body.promocode = null;
        }
        if (addons.length > 0) {
            body.addons = addons;
        }
        else {
            body.addons = [];
        }
        try {
            // console.log("BODY CART::: ", body);
            let res = await modifyCart(body);
            setDeliveryType(res.data.cartDetails.car.deliveryMethod.id === 'BOTH' ? "HOME" : res.data.cartDetails.car.deliveryMethod.id);
            setLoading(false);
            setPromoCodeLoading(false);
            setError(false);
        }
        catch (error) {
            console.log("ERROR ADD CART::: ", error);
            ShowMessage(error, 'fail');
            setPromoCodeLoading(false);
            setLoading(false);
        }
    }

    const confirmOrder = (paymentMethodForced = null) => {
        if (deliveryType === 'HOME' && !address) {
            ShowMessage(t('plsChooseAddress'), 'info');
            setLoadingOrder(false);
            return;
        }
        let pM = paymentMethod || paymentMethodForced;
        if (!pM) {
            ShowMessage(t('plsChoosePaymentMethod'), 'info');
            setLoadingOrder(false);
            return;
        }
        if (pM.type === 'MANUAL' && !documents) {
            ShowMessage(t('documentsRequired'), 'info');
            setLoadingOrder(false);
            return;
        }
        let _data = { car: cartData.car.id };
        _data.payment = { method: pM.id };
        _data.shipment = { deliveryMethod: deliveryType, fastShipment: expressActivated };
        if (deliveryType === 'HOME') {
            _data.shipment = { ..._data.shipment, address: address.id };
        }
        if (pM.type === 'MANUAL') {
            _data.documents = documents;
        }
        if (notes) {
            _data.notes = notes;
        }
        console.log("DATA ORDER CREATE:::: ", _data);
        setLoadingOrder(true);
        createCarOrderApi(_data).then(res => {
            // console.log("ORDER::: ", res.data);
            // console.log("CHECKOUT ID::: ", res.data.payment.checkoutId);
            if (pM.type === 'GATEWAY') {
                props.navigation.navigate('GatewayPayment', { data: res.data });
                setLoadingOrder(false);
                return;
            }
            else if (pM.type === 'AUTOMATIC') {
                props.navigation.navigate('AutomaticReceiptModal', { id: res.data.id, payment: res.data.payment });
                // props.navigation.navigate('OrderDetails', { id: res.data.id });
                setLoadingOrder(false);
                // dispatch(refresh('orderList'));
                // clearCart();
                return;
            }
            props.navigation.navigate('OrderConfirmedModal', { bankTransfer: pM.type === "MANUAL" });
            setLoadingOrder(false);
        }).catch(error => {
            console.log("ERRROOOO ", error);
            // ShowMessage(error, 'fail');
            props.navigation.navigate('PaymentFailedModal');
            setLoadingOrder(false);
        });
    }

    const lang = () => {
        return rtl ? "ar" : "en";
    }

    const renderVehicle = () => {
        return (
            <View style={{
                marginHorizontal: scale(20), borderWidth: 1, borderRadius: 20, borderColor: "#ECECEC",
                paddingHorizontal: scale(5), paddingVertical: scale(5), flexDirection: 'row', alignItems: "center"
            }}>
                <FastImage source={{ uri: cdnImage(cartData.car.image, 80, scaledWidth(38)) }} resizeMode="cover"
                    style={{ borderRadius: 15, overflow: "hidden", width: scaledWidth(38), height: scaledWidth(30) }} />
                <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(10) }}>
                    <Text bold size={7} style={{ lineHeight: lineScale(10) }}>{typeof cartData.car.name === 'object' ? cartData.car.name[lang()] : cartData.car.name}</Text>
                    <View style={{ marginVertical: scale(4) }}>
                        <Text color={colors.textSecondary} size={7.5} bold style={{ lineHeight: lineScale(10) }}><Text color={colors.textSecondary} size={8.2} currency>{"SAR"}</Text>{` ${parseNum.format(parseInt(cartData.car.hasOffer ? cartData.car.priceAfterOffer : cartData.car.priceExchange))}`}</Text>
                        {cartData.car.hasOffer ? <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(8), textDecorationLine: 'line-through' }}><Text color={colors.textTriary} size={7.2} currency>{"SAR"}</Text>{` ${parseNum.format(parseInt(cartData.car.priceExchange))}`}</Text> : null}
                    </View>
                    {cartData.car.interiorColor && (cartData.car.interiorColor.code || cartData.car.interiorColor.code2) ? <View style={{ flexDirection: 'row' }}>
                        <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(Platform.OS === 'ios' ? 7 : 8.5) }}>{`${t('color')}: `}</Text>
                        <View style={{ marginHorizontal: scale(4), width: scaledWidth(8), borderRadius: 20, overflow: "hidden", flexDirection: 'row', height: scaledHeight(1.7), marginTop: scale(3), borderColor: "#E9E9E9", borderWidth: 1 }}>
                            {cartData.car.interiorColor.code ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${cartData.car.interiorColor.code.includes('#') ? '' : '#'}${cartData.car.interiorColor.code}` }} /> : null}
                            <View style={{ borderWidth: 0, borderRightWidth: 1, borderRightColor: "white", backgroundColor: "white" }} />
                            {cartData.car.interiorColor.code2 ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${cartData.car.interiorColor.code2.includes('#') ? '' : '#'}${cartData.car.interiorColor.code2}` }} /> : null}
                        </View>
                    </View> : null}
                </View>
                <TouchableOpacity style={{
                    position: "absolute", right: scale(8), bottom: scale(8), backgroundColor: "#F3F3F3", borderWidth: 1, borderColor: "#DBDBDB", alignItems: 'center',
                    justifyContent: "center", ...defaultStyles.circle(7)
                }} activeOpacity={0.8} onPress={() => {
                    props.navigation.navigate('DeleteCartModal', {
                        confirm: () => {
                            clearCart();
                        }
                    })
                }}>
                    <Icon name="delete" type="AntDesign" color="#141513" size={7} />
                </TouchableOpacity>
            </View>
        );
    }

    const renderExpressShipment = () => {
        if (cartData.car.fastShipment && company.airShipment && company.airShipment.additionalCosts) {
            return (
                <View style={{
                    marginTop: scale(10), marginHorizontal: scale(20), borderTopColor: "#E9E9E9",
                    borderTopWidth: 1, paddingTop: scale(8), alignItems: "center"
                }}>
                    <Text bold size={8} style={{ lineHeight: lineScale(10) }}>{t('shipmentMethod')}</Text>
                    <Text size={6.5} style={{ lineHeight: lineScale(8.5), textAlign: 'center', marginTop: scale(4) }}>{t('shipmentMsg')}</Text>

                    <TouchableOpacity activeOpacity={0.8} style={{
                        alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', marginTop: scale(4),
                        borderWidth: 1, borderColor: "#E6E9EA", borderRadius: 15, paddingHorizontal: scale(8), paddingVertical: scale(6),
                    }} onPress={() => {
                        setExpressActivated(!expressActivated);
                    }}>
                        <Image source={Images.airShipment} equalSize={6.5} resizeMode="contain" />
                        <View style={{ flex: 1, paddingHorizontal: scale(10) }}>
                            <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('fastShipmentAir')}</Text>
                            <Text color={colors.textSecondary} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{`${t('fastShipmentMsg')} ${company?.airShipment.fromPeriod} ${t('to')} ${company?.airShipment.toPeriod} ${t('days')}`}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text color={colors.textSecondary} size={6.5} style={{ lineHeight: lineScale(8.5), marginTop: scale(2) }}>{"+ "}<Text color={colors.textSecondary} size={7.2} currency>{"SAR"}</Text>{` ${parseNum.format(company?.airShipment.additionalCosts)}`}</Text>
                            <RadioButton circle toggle active={expressActivated} borderColor={colors.textSecondary} size={5} innerSize={3.5} innerColor={expressActivated ? colors.textSecondary : "white"} onPress={(val) => {
                                setExpressActivated(!expressActivated);
                            }} style={{ marginHorizontal: scale(6) }} />
                        </View>
                    </TouchableOpacity>
                </View>
            );
        }
    }

    const renderNotes = () => {
        return (
            <View style={{
                marginTop: scale(10), marginHorizontal: scale(20), borderTopColor: "#E9E9E9",
                borderTopWidth: 1, paddingTop: scale(10)
            }}>
                <View style={{
                    alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                    backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(4), marginBottom: scale(4)
                }}>
                    <View style={{ flex: 1 }}>
                        <Input name="notes" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                            onChangeText={(text) => setNotes(text)} placeholder={t('notes')} multiline cursorColor="black"
                            style={{ color: "black", textAlignVertical: "top", height: scaledHeight(14), paddingTop: scale(4) }} />
                    </View>
                </View>
            </View>
        );
    }

    const renderShipmentMethod = () => {
        if (cartData.car.deliveryMethod.id === 'SHOWROOM') {
            return;
        }
        return (
            <View style={{
                marginTop: scale(10), marginHorizontal: scale(20), borderTopColor: "#E9E9E9",
                borderTopWidth: 1, paddingTop: scale(10)
            }}>
                <View style={{ flexDirection: 'row', alignItems: "center" }}>
                    <Image source={Images.shipmentTruck} equalSize={6.5} resizeMode="contain" />
                    <Text bold size={8} style={{ lineHeight: lineScale(9), marginHorizontal: scale(6) }}>{t('receiveMethodInKSA')}</Text>
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: scale(8) }}>
                    <TouchableOpacity activeOpacity={0.8} style={{
                        flex: 1, backgroundColor: deliveryType === 'HOME' ? colors.buttonPrimary : "#ECECEC",
                        alignItems: 'center', justifyContent: "center", borderRadius: 20, paddingTop: scale(8), paddingBottom: scale(6)
                    }} onPress={() => {
                        setDeliveryType("HOME");
                    }}>
                        <Text color={deliveryType === 'HOME' ? "white" : "#636270"} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('deliverToHome')}</Text>
                    </TouchableOpacity>
                    {cartData.car.deliveryMethod.id === 'HOME' ? null : <View style={{ marginHorizontal: scale(2) }} />}
                    {cartData.car.deliveryMethod.id === 'BOTH' ? <TouchableOpacity activeOpacity={0.8} style={{
                        flex: 1, backgroundColor: deliveryType === 'SHOWROOM' ? colors.buttonPrimary : "#ECECEC",
                        alignItems: 'center', justifyContent: "center", borderRadius: 20, paddingTop: scale(8), paddingBottom: scale(6)
                    }} onPress={() => {
                        setDeliveryType("SHOWROOM");
                    }}>
                        <Text color={deliveryType === 'SHOWROOM' ? "white" : "#636270"} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('recieveFromShowRoom')}</Text>
                    </TouchableOpacity> : null}
                </View>

                {deliveryType === 'HOME' ? <TouchableOpacity activeOpacity={0.8} style={{
                    alignSelf: "stretch", borderRadius: 20 + scale(6), paddingHorizontal: scale(3), marginTop: scale(12),
                    paddingVertical: scale(2), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                    backgroundColor: "#ECECEC",
                }} onPress={() => {
                    props.navigation.navigate('ChooseAddressModal', {
                        chosenAddress: (address) => {
                            setAddress(address);
                        }
                    });
                }}>
                    <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(12) }}>
                        <Image source={Images.pinBorder} equalSize={10} resizeMode="contain" />
                    </View>

                    <View style={{ flex: 1, paddingHorizontal: scale(8), justifyContent: "center", marginVertical: scale(4) }}>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('address')}</Text>
                        <Text size={7} color={colors.textSecondary} style={{ lineHeight: lineScale(9) }}>{address ? `${address.street} ${typeof address.region.name === 'object' ? rtl ? address.region.name.ar : address.region.name.en : address.region.name}${t('comma')} ${typeof address.city.name === 'object' ? rtl ? address.city.name.ar : address.city.name.en : address.city.name}${t('comma')} ${typeof address.country.name === 'object' ? rtl ? address.country.name.ar : address.country.name.en : address.country.name}` : t('chooseAddress1')}</Text>
                    </View>

                    <Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={8} reverse style={{ paddingHorizontal: scale(10) }} />
                </TouchableOpacity> : null}
            </View>
        );
    }

    if (loading || error) {
        return (
            <View style={{
                flex: 1, backgroundColor: colors.statusBarPrimary
            }}>
                <Header title={t('cart')} navigation={props.navigation} overrideBack={() => {
                    if (insideNav) {
                        props.navigation.pop();
                    }
                    else {
                        props.navigation.jumpTo('Home');
                    }
                }} />

                <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: scale(10), alignItems: "center", justifyContent: "center" }}>
                    {loading ? <LottieLoading loading={true} /> : <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' }}>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('ui-error-happened')}</Text>
                        <Button title={t('ui-retry')} style={{ alignItems: "center", paddingHorizontal: scale(20), paddingBottom: scale(2), paddingTop: scale(2) }} radius={20}
                            backgroundColor={colors.buttonPrimary} color="white" onPress={() => {
                                getCarForCart();
                            }} />
                    </View>}
                </View>
            </View>
        );
    }

    if (!cartData.car || !cartData) {
        return (
            <View style={{
                flex: 1, backgroundColor: colors.statusBarPrimary
            }}>
                <Header title={t('cart')} navigation={props.navigation} overrideBack={() => {
                    if (insideNav) {
                        props.navigation.pop();
                    }
                    else {
                        props.navigation.jumpTo('Home');
                    }
                }} />

                <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: scale(10), alignItems: "center", justifyContent: "center" }}>
                    <Empty image={Images.emptyCart} text={t('noCarsFound')} subText={t('browseAndChooseCar')} />
                </View>
            </View>
        );
    }

    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header title={t('cart')} navigation={props.navigation} overrideBack={() => {
                if (insideNav) {
                    props.navigation.pop();
                }
                else {
                    props.navigation.jumpTo('Home');
                }
            }} />
            <KeyboardAvoidingView style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, }} enabled={Platform.OS === 'ios'} behavior="padding">
                <View style={{ flex: 1 }}>
                    <ScrollView style={{ flex: 1, paddingTop: scale(10) }} contentContainerStyle={{ paddingBottom: scale(10) }}
                        showsVerticalScrollIndicator={false}>
                        {renderVehicle()}
                        {renderExpressShipment()}
                        {renderShipmentMethod()}
                        <DiscountInput value={cartData.payment.promocodeValue} loading={promoCodeLoading} onConfirmPromo={(code) => setPromoCode(code)} />
                        {/* {renderNotes()} */}
                        <PaymentMethods overrideConfirmOrder={(paymentMethod) => {
                            confirmOrder(paymentMethod);
                        }} submitTransferFrom={(docs) => {
                            setDocuments(docs);
                        }} />
                    </ScrollView>
                    {keybaordShow ? null : <Receipt product={cartData.car} cartOptions={cartOptions} loading={loadingOrder} payment={cartData.payment} confirmOrder={() => {
                        confirmOrder();
                    }} onChangeAddons={(addons) => {
                        setAddons(addons);
                    }} />}
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}

export default Cart;