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
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';

const Receipt = (props) => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const { product } = props;
    const [showDetails, setShowDetails] = useState(false);

    const renderIncExMessage = () => {
        if (product.includingTaxesAndPlatesExceptInsurance) {
            return (
                <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(8) }}>
                    {t('incTaxAndPlateExInsurance')}
                </Text>
            );
        }
        if (product.includingTransferAndOwnershipExceptInsurance) {
            return (
                <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(8) }}>
                    {t('incTransferAndOwnerExInsurance')}
                </Text>
            );
        }
        if (product.includingAndExceptCustomsAndTaxes) {
            return (
                <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(8) }}>
                    {t('incAndExCustomsAndTaxes')}
                </Text>
            );
        }
    };

    const renderDetails = () => {
        if (!showDetails) {
            return;
        }
        return (
            <View style={{ alignSelf: 'stretch', marginTop: scale(10) }}>
                <View style={{ borderBottomColor: "#E9E9E9", borderBottomWidth: 1, paddingBottom: scale(6), flexDirection: 'row' }}>
                    <View style={{ flex: 1 }}>
                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('Total Price')}</Text>
                        {renderIncExMessage()}
                    </View>
                    <Text color="#717171" size={7} style={{ lineHeight: lineScale(9) }}>{`${1500} ${t('EG')}`}</Text>
                </View>

                <View style={{ borderBottomColor: "#E9E9E9", borderBottomWidth: 1, paddingTop: scale(6), paddingBottom: scale(4) }}>
                    <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('carAdvancePayment')}</Text>
                        <Text color="#717171" size={7} style={{ lineHeight: lineScale(9) }}>{`${1500} ${t('EG')}`}</Text>
                    </View>

                    <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('remainingPrice')}</Text>
                        <Text color="#717171" size={7} style={{ lineHeight: lineScale(9) }}>{`${25000} ${t('EG')}`}</Text>
                    </View>

                    <View style={{ flexDirection: 'row', alignSelf: "stretch", justifyContent: "space-between" }}>
                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('discountValue')}</Text>
                        <Text color="#717171" size={7} style={{ lineHeight: lineScale(9) }}>{`${-200} ${t('EG')}`}</Text>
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
                    <Text bold size={8} color={colors.textSecondary} style={{ lineHeight: lineScale(10) }}>{`${1500.00} ${t('EG')}`}</Text>
                </View>
                <View style={{ alignSelf: 'stretch', justifyContent: "center" }}>
                    <Button title={t('confirmPay')} radius={25} size={7.5} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                        style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, paddingHorizontal: scale(25) }} onPress={() => {
                            navigation.navigate('OrderConfirmedModal');
                        }} />
                </View>
            </View>
        </View>
    );
}

export default Receipt;