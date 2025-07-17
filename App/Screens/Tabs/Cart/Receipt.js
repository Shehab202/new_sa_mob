import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Icon, Image, RadioButton, Text, Input, LottieLoading, Empty, Button } from '../../../Components';
import { API_ENDPOINT, API_ENDPOINT1 } from '../../../configs';
import { clearCart } from '../../../Redux/cart';
import { getPaymentMethodsApi } from '../../../Utils/api';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { parseNum } from '../../../Utils/HelperFunctions';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';

const Receipt = (props) => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const { product, payment, loading, confirmOrder, cartOptions, onChangeAddons } = props;
    const { rtl } = useSelector((state) => ({
        rtl: state.lang.rtl,
    }));
    const [showDetails, setShowDetails] = useState(false);

    const renderIncExMessage = () => {
        if (product.include) {
            return (
                <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(8) }}>
                    {typeof product.include.name === 'object' ? rtl ? product.include.name.ar : product.include.name.en : product.include.name}
                </Text>
            );
        }
    };

    const calculatePrice = (amount, type) => {
        if (type === 'PERCENTAGE') {
            return product.priceAfterOffer * amount / 100;
        }
        return amount;
    }

    const renderAddons = () => {
        let _addons = cartOptions.addons.map(item => {
            let addon = product.addons.find(x => x.id === item);
            if (addon) {
                return (
                    <View key={`${item}`} style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                        <View style={{ marginTop: scale(Platform.OS === 'ios' ? 8 : 6), backgroundColor: colors.buttonPrimary, ...defaultStyles.circle(2) }} />
                        <View style={{ alignSelf: 'stretch', flexDirection: 'row', flex: 1 }}>
                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5), marginHorizontal: scale(4) }}>{addon.name}</Text>
                        </View>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}><Text size={8.2} currency>{"SAR"}</Text> {`${parseNum.format(parseInt(calculatePrice(addon.amount, addon.type)))}`}</Text>
                    </View>
                );
            }
            return;
        });
        return (
            <View style={{ marginTop: scale(6), alignSelf: 'stretch' }}>
                {_addons}
            </View>
        );
    }

    const renderDetails = () => {
        if (!showDetails) {
            return;
        }
        return (
            <View style={{ alignSelf: 'stretch', marginTop: scale(10) }}>
                <View style={{ borderBottomColor: "#E9E9E9", borderBottomWidth: 1, paddingBottom: scale(6), flexDirection: 'row' }}>
                    <View style={{ flex: 1 }}>
                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('carValue')}</Text>
                        {renderIncExMessage()}
                    </View>
                    <Text size={7} style={{ lineHeight: lineScale(9) }}><Text size={8.2} currency>{"SAR"}</Text> {`${parseNum.format(parseInt(payment.priceAfterOffer))}`}</Text>
                </View>

                {product.addons && product.addons.length > 0 ? <View style={{ borderBottomColor: "#E9E9E9", borderBottomWidth: 1, paddingTop: scale(8), paddingBottom: scale(4) }}>
                    <View style={{ alignSelf: 'stretch', alignItems: 'center', flexDirection: 'row', justifyContent: "space-between" }}>
                        <View style={{ alignSelf: 'stretch', flex: 1, justifyContent: "center" }}>
                            <Text color={colors.textSecondary} size={7} bold style={{ lineHeight: lineScale(9) }}>{t('addons')}</Text>
                        </View>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => {
                            navigation.navigate("AddonsModal", {
                                car: product, onConfirm: (addons) => {
                                    onChangeAddons(addons);
                                    navigation.pop();
                                }
                            })
                        }} style={{
                            alignItems: 'center', justifyContent: 'center', backgroundColor: "#EEEEEE", borderRadius: 15, paddingHorizontal: scale(8),
                            paddingVertical: scale(2), flexDirection: 'row',
                        }}>
                            <Icon name="edit" type="MaterialIcons" color={"#636270"} size={8} />
                            <View style={{ marginHorizontal: scale(2) }} />
                            <Text color="#636270" size={6.5} style={{ lineHeight: lineScale(9) }}>{t('edit')}</Text>
                        </TouchableOpacity>
                    </View>

                    {renderAddons()}
                </View> : null}

                <View style={{ borderBottomColor: "#E9E9E9", borderBottomWidth: 1, paddingTop: scale(6), paddingBottom: scale(4) }}>
                    {payment.fastShipment ? <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('fastShipmentCost')}</Text>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}><Text size={8.2} currency>{"SAR"}</Text> {`${parseNum.format(parseInt(payment.fastShipment))}`}</Text>
                    </View> : null}

                    <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('totalCarValue')}</Text>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}><Text size={8.2} currency>{"SAR"}</Text> {`${parseNum.format(parseInt(payment.priceAfterAddons))}`}</Text>
                    </View>

                    {payment.promocodeValue ? <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('discountValue')}</Text>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{"-"} <Text size={8.2} currency>{"SAR"}</Text> {`${parseNum.format(parseInt(payment.promocodeValue))}`}</Text>
                    </View> : null}

                    {payment.promocodeValue ? <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('totalAfterDiscount')}</Text>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}><Text size={8.2} currency>{"SAR"}</Text> {`${parseNum.format(parseInt(payment.priceAfterDiscount))}`}</Text>
                    </View> : null}

                    <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('carAdvancePayment')}</Text>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}><Text size={8.2} currency>{"SAR"}</Text> {`${parseNum.format(parseInt(payment.carOrderAdvance))}`}</Text>
                    </View>

                    <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('remainingPrice')}</Text>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}><Text size={8.2} currency>{"SAR"}</Text> {`${parseNum.format(parseInt(payment.remainder))}`}</Text>
                    </View>
                </View>
            </View>
        );
    }

    return (
        <View style={{
            alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(), paddingHorizontal: scale(20),
            shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
            shadowColor: '#000000',
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
        }}>
            <TouchableOpacity activeOpacity={0.8} onPress={() => {
                setShowDetails(!showDetails);
            }} style={{
                alignItems: "center", justifyContent: 'center', backgroundColor: "#EEEEEE",
                borderRadius: 15, alignSelf: 'stretch', paddingVertical: scale(3), flexDirection: 'row', marginTop: scale(12)
            }}>
                <Text color={"#636270"} size={6.5} style={{ lineHeight: lineScale(8.5) }}>{showDetails ? t('lessDetails') : t('showPaymentDetails')}</Text>
                <View style={{ marginHorizontal: scale(2) }} />
                <Icon name={showDetails ? "keyboard-arrow-down" : "keyboard-arrow-up"} type="MaterialIcons" color="#636270" size={10} />
            </TouchableOpacity>

            {renderDetails()}

            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: scale(10), marginBottom: scale(10) }}>
                <View style={{ flex: 1, }}>
                    <Text bold size={7} color="#141513" style={{ lineHeight: lineScale(9) }}>{t('carAdvancePayment')}</Text>
                    <Text bold size={8} color={colors.textSecondary} style={{ lineHeight: lineScale(10) }}><Text color={colors.textSecondary} size={9.2} currency>{"SAR"}</Text> {`${parseNum.format(parseInt(payment.carOrderAdvance))}`}</Text>
                </View>
                <View style={{ alignSelf: 'stretch', justifyContent: "center" }}>
                    <Button title={t('confirmPay')} radius={25} size={7.5} color="white" backgroundColor={colors.buttonPrimary} elevation={2} loading={loading}
                        style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, paddingHorizontal: scale(25) }} onPress={() => {
                            confirmOrder();
                        }} />
                </View>
            </View>
        </View>
    );
}

export default Receipt;