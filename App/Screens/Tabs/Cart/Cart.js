import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Empty, Header, Icon, Image, RadioButton, Text } from '../../../Components';
import { API_ENDPOINT } from '../../../configs';
import { clearCart } from '../../../Redux/cart';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import DiscountInput from './DiscountInput';
import PaymentMethods from './PaymentMethods';
import Receipt from './Receipt';
import TransferForm from './TransferForm';

const Cart = (props) => {
    const { t, i18n } = useTranslation();
    const { insideNav } = props.route.params || {};
    const { products, rtl } = useSelector(state => ({
        products: state.cart.products,
        rtl: state.lang.rtl,
    }));
    const [product, setProduct] = useState(products.length > 0 ? products[0] : null);
    const [expressActivated, setExpressActivated] = useState(false);
    const [deliveryType, setDeliveryType] = useState('DELIVERY');

    useEffect(() => {
        setProduct(products.length > 0 ? products[0] : null);
    }, [products]);

    const lang = () => {
        return rtl ? "ar" : "en";
    }

    const renderVehicle = () => {
        return (
            <View style={{
                marginHorizontal: scale(20), borderWidth: 1, borderRadius: 20, borderColor: "#ECECEC",
                paddingHorizontal: scale(5), paddingVertical: scale(5), flexDirection: 'row', alignItems: "center"
            }}>
                <Image source={{ uri: `${API_ENDPOINT}${product.image}` }} resizeMode="cover"
                    style={{ borderRadius: 15, overflow: "hidden", width: scaledWidth(38), height: scaledWidth(30) }} />
                <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(10) }}>
                    <Text bold size={7} style={{ lineHeight: lineScale(10) }}>{typeof product.name === 'object' ? product.name[lang()] : product.name}</Text>
                    <Text color={colors.textSecondary} size={7.5} bold style={{ lineHeight: lineScale(10), marginVertical: scale(4) }}>{`${parseFloat(product.priceAfterOffer).toFixed(2)} ${t('EG')}`}</Text>
                    {product.variousInteriorColor && (product.variousInteriorColor.code || product.variousInteriorColor.code2) ? <View style={{ flexDirection: 'row' }}>
                        <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{`${t('color')}: `}</Text>
                        <View style={{ marginHorizontal: scale(2), width: scaledWidth(8), borderRadius: 20, overflow: "hidden", flexDirection: 'row', height: scaledHeight(1.7), marginTop: scale(2) }}>
                            {product.variousInteriorColor.code ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${product.variousInteriorColor.code.includes('#') ? '' : '#'}${product.variousInteriorColor.code}` }} /> : null}
                            <View style={{ borderRightWidth: 1, borderRightColor: "white", backgroundColor: "white" }} />
                            {product.variousInteriorColor.code2 ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${product.variousInteriorColor.code2.includes('#') ? '' : '#'}${product.variousInteriorColor.code2}` }} /> : null}
                        </View>
                    </View> : null}
                </View>
                <TouchableOpacity style={{
                    position: "absolute", right: scale(8), bottom: scale(8), backgroundColor: "#F3F3F3", borderWidth: 1, borderColor: "#DBDBDB", alignItems: 'center',
                    justifyContent: "center", ...defaultStyles.circle(7)
                }} activeOpacity={0.8} onPress={() => {
                    clearCart();
                }}>
                    <Icon name="delete" type="AntDesign" color="#141513" size={7} />
                </TouchableOpacity>
            </View>
        );
    }

    const renderExpressShipment = () => {
        if (product.category.type === 'CARS_FOR_IMPORT') {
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
                        setExpressActivated(!expressActivated)
                    }}>
                        <Image source={Images.airShipment} equalSize={6.5} resizeMode="contain" />
                        <View style={{ flex: 1, paddingHorizontal: scale(10) }}>
                            <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('fastShipmentAir')}</Text>
                            <Text color={colors.textSecondary} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('fastShipmentMsg')}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text color={colors.textSecondary} size={6.5} style={{ lineHeight: lineScale(8.5), marginTop: scale(2) }}>{`+ ${150} ${t('EG')}`}</Text>
                            <RadioButton circle toggle active={expressActivated} borderColor={colors.textSecondary} size={5} innerSize={3.5} innerColor={expressActivated ? colors.textSecondary : "white"} onPress={(val) => {

                            }} style={{ marginHorizontal: scale(6) }} />
                        </View>
                    </TouchableOpacity>
                </View>
            );
        }
    }

    const renderShipmentMethod = () => {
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
                        flex: 1, backgroundColor: deliveryType === 'DELIVERY' ? colors.buttonPrimary : "#ECECEC",
                        alignItems: 'center', justifyContent: "center", borderRadius: 20, paddingTop: scale(8), paddingBottom: scale(6)
                    }} onPress={() => {
                        setDeliveryType("DELIVERY");
                    }}>
                        <Text color={deliveryType === 'DELIVERY' ? "white" : "#636270"} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('deliverToHome')}</Text>
                    </TouchableOpacity>
                    <View style={{ marginHorizontal: scale(2) }} />
                    <TouchableOpacity activeOpacity={0.8} style={{
                        flex: 1, backgroundColor: deliveryType === 'SHOWROOM' ? colors.buttonPrimary : "#ECECEC",
                        alignItems: 'center', justifyContent: "center", borderRadius: 20, paddingTop: scale(8), paddingBottom: scale(6)
                    }} onPress={() => {
                        setDeliveryType("SHOWROOM");
                    }}>
                        <Text color={deliveryType === 'SHOWROOM' ? "white" : "#636270"} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('recieveFromShowRoom')}</Text>
                    </TouchableOpacity>
                </View>

                {deliveryType === 'DELIVERY' ? <TouchableOpacity activeOpacity={0.8} style={{
                    alignSelf: "stretch", borderRadius: 20 + scale(6), paddingHorizontal: scale(3), marginTop: scale(12),
                    paddingVertical: scale(2), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                    backgroundColor: "#ECECEC",
                }} onPress={() => {
                    props.navigation.navigate('ChooseAddressModal');
                }}>
                    <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(12) }}>
                        <Image source={Images.pinBorder} equalSize={10} resizeMode="contain" />
                    </View>

                    <View style={{ flex: 1, paddingHorizontal: scale(8), justifyContent: "center", marginVertical: scale(4) }}>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('address')}</Text>
                        <Text size={7} color={colors.textSecondary} style={{ lineHeight: lineScale(9) }}>{t('chooseAddress1')}</Text>
                    </View>

                    <Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={8} reverse style={{ paddingHorizontal: scale(10) }} />
                </TouchableOpacity> : null}
            </View>
        );
    }

    if (products.length === 0 || !product) {
        return (
            <View style={{
                flex: 1, backgroundColor: colors.statusBarPrimary
            }}>
                <Header title={t('cart')} navigation={props.navigation} overrideBack={() => {
                    // props.navigation.dispatch(CommonActions.reset({
                    //     index: 0,
                    //     routes: [{ name: "AppScreenNavigation" }]
                    //     // AppScreenNavigation
                    //     // Intro
                    // }))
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
            <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, }}>
                <ScrollView style={{ flex: 1, paddingTop: scale(10) }} contentContainerStyle={{ paddingBottom: scale(10) }}
                    showsVerticalScrollIndicator={false}>
                    {renderVehicle()}
                    {renderExpressShipment()}
                    {renderShipmentMethod()}
                    <DiscountInput />
                    <PaymentMethods />
                </ScrollView>
                <Receipt product={product} />
            </View>
        </View>
    );
}

export default Cart;