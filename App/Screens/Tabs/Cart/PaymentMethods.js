import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Icon, Image, RadioButton, Text, Input, LottieLoading, Empty } from '../../../Components';
import { API_ENDPOINT, API_ENDPOINT1 } from '../../../configs';
import { clearCart, setPaymentMethod } from '../../../Redux/cart';
import { getPaymentMethodsApi } from '../../../Utils/api';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import TransferForm from './TransferForm';

const PaymentMethods = (props) => {
    const { t } = useTranslation();
    const { submitTransferFrom } = props;
    const { paymentMethodsStore, paymentMethod, company, rtl } = useSelector((state) => ({
        paymentMethodsStore: state.auth.paymentMethods,
        paymentMethod: state.cart.paymentMethod,
        company: state.auth.company,
        rtl: state.lang.rtl,
    }));
    const [chosenMethod, setChosenMethod] = useState(paymentMethod ?? {});
    const [loading, setLoading] = useState(false);
    const [paymentMethods, setPaymentMethods] = useState(paymentMethodsStore ? paymentMethodsStore : []);
    const [error, setError] = useState(false);

    const dispatch = useDispatch();

    const getPaymentMethodsIfError = () => {
        if (paymentMethodsStore.length > 0) {
            setPaymentMethods(paymentMethodsStore);
            return;
        }
        setLoading(true);
        getPaymentMethodsApi({ active: true }).then(res => {
            setPaymentMethods(res.data);
            setLoading(false);
            setError(false);
        }).catch(error => {
            setLoading(false);
            setError(true);
        });
    }

    useEffect(() => {
        getPaymentMethodsIfError();
    }, []);

    const renderPaymentDetails = () => {
        if (company?.paymentDetails && company.paymentDetails.length > 0) {
            let _bullets = company.paymentDetails.map((item, index) => {
                return (
                    <View key={`bullet_${index}`} style={{ flexDirection: 'row', marginTop: scale(6) }}>
                        <Icon name="checkmark-circle" type="Ionicons" color={colors.textSecondary} size={10} />
                        <View style={{ flex: 1, paddingStart: scale(6), paddingTop: scale(2) }}>
                            <Text size={7} style={{ lineHeight: lineScale(9) }}>{item}</Text>
                        </View>
                    </View>
                );
            });

            return (
                <View style={{ marginTop: scale(5), alignSelf: "stretch" }}>
                    {_bullets}
                </View>
            );
        }
        return;
    }

    const Row = (item) => {
        // console.log("PAYMENTS METHODS:::: ", item);
        return (
            <TouchableOpacity style={{
                borderColor: chosenMethod.id === item.id ? "black" : "#ECECEC", borderWidth: Platform.OS === 'ios' ? chosenMethod.id === item.id ? 1 : 0 : 1, borderRadius: 10,
                alignItems: 'center', justifyContent: "center", backgroundColor: "white",
                marginHorizontal: scale(4), alignSelf: "stretch", paddingBottom: scale(4), paddingTop: scale(4), minWidth: scaledWidth(28), ...defaultStyles.elevationGame(0.1, "black", 10, 6)
            }} activeOpacity={0.8} onPress={() => {
                setChosenMethod(item);
                dispatch(setPaymentMethod(item));
            }}>
                <Image source={{ uri: `${item.image}` }} style={{ width: item.name.includes('pple') || item.name.includes('ابل') || item.name.includes('أبل') ? scaledWidth(20) : scaledWidth(16), height: scaledHeight(5) }} resizeMode="contain" />
                {item.name.includes('pple') || item.name.includes('ابل') || item.name.includes('أبل') ? null : <View style={{ alignSelf: 'stretch', alignItems: 'center' }}>
                    <Text color={"#636270"} numberOfLines={1} size={6.5} style={{ lineHeight: lineScale(8.5), marginTop: scale(4) }}>{item.name}</Text>
                </View>}
            </TouchableOpacity>
        );
    }

    return (
        <View style={{
            marginTop: scale(10), borderTopColor: "#E9E9E9", marginHorizontal: scale(20),
            borderTopWidth: 1, paddingTop: scale(8), alignSelf: 'stretch'
        }}>
            <Text bold size={8} style={{ lineHeight: lineScale(10), textAlign: 'center' }}>{t('choosePaymentMethod')}</Text>

            {renderPaymentDetails()}

            <FlatList style={{ flex: 1, minHeight: scaledHeight(22) }} contentContainerStyle={{ marginTop: scale(12), marginBottom: scale(10) }}
                numColumns={3} ItemSeparatorComponent={<View style={{ marginVertical: scale(4) }} />}
                data={paymentMethods} keyExtractor={item => item.id}
                renderItem={({ item }) => Row(item)} showsVerticalScrollIndicator={false}
                ListEmptyComponent={loading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noResultsFound')} />} />

            {chosenMethod.id && chosenMethod.type === 'MANUAL' && chosenMethod.props.length > 0 ? <View style={{ alignSelf: "stretch" }}>
                {chosenMethod.props[0] ? <Text size={6.5} color="#141513" style={{ lineHeight: lineScale(8.5) }}>
                    {`${chosenMethod.props[0].label} : ${chosenMethod.props[0].value}`}
                </Text> : null}
                {chosenMethod.props[1] ? <Text size={6.5} color="#141513" style={{ lineHeight: lineScale(8.5) }}>
                    {`${chosenMethod.props[1].label} : ${chosenMethod.props[1].value}`}
                </Text> : null}
                {chosenMethod.props[2] ? <Text size={6.5} color="#141513" style={{ lineHeight: lineScale(8.5) }}>
                    {`${chosenMethod.props[2].label} : ${chosenMethod.props[2].value}`}
                </Text> : null}
                {chosenMethod.props[3] ? <Text size={6.5} color="#141513" style={{ lineHeight: lineScale(8.5) }}>
                    {`${chosenMethod.props[3].label} : ${chosenMethod.props[3].value}`}
                </Text> : null}
            </View> : null}
            {chosenMethod.id && chosenMethod.type === 'MANUAL' ? <TransferForm submitTransferFrom={(values) => {
                submitTransferFrom(values);
            }} /> : null}
        </View>
    );
}

export default PaymentMethods;