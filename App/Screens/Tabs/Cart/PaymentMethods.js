import Clipboard from '@react-native-clipboard/clipboard';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Icon, Image, RadioButton, Text, Input, LottieLoading, Empty, ImagePicker } from '../../../Components';
import { API_ENDPOINT, API_ENDPOINT1 } from '../../../configs';
import { clearCart, setPaymentMethod } from '../../../Redux/cart';
import { getPaymentMethodsApi } from '../../../Utils/api';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import ShowMessage from '../../../Utils/ShowMessage';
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
    const [imagePickerVisible, setImagePickerVisible] = useState(false);
    const [images, setImages] = useState([]);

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

    const getPaymentMethodsWithoutApplePay = () => {
        let _data = [...paymentMethods];
        let index = _data.findIndex(x => x.gateway === 'APPLEPAY');
        if (index !== -1) {
            _data.splice(index, 1);
            return _data;
        }
        return paymentMethods;
    }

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
                <View style={{ marginBottom: scale(10), paddingHorizontal: scale(4), paddingVertical: scale(4), borderColor: "#2E7CBE", borderWidth: 1, borderRadius: 20, alignSelf: "stretch" }}>
                    {_bullets}
                </View>
            );
        }
        return;
    }

    const renderApplePay = () => {
        let _applePay = paymentMethods.find(x => x.gateway === 'APPLEPAY');
        if (_applePay) {
            return (
                <TouchableOpacity activeOpacity={0.8} style={{
                    alignSelf: "stretch", alignItems: "center", justifyContent: "center", borderRadius: 5, backgroundColor: "black",
                    marginTop: scale(10), marginHorizontal: scale(2), paddingVertical: scale(3)
                }} onPress={() => {
                    setChosenMethod(_applePay);
                    dispatch(setPaymentMethod(_applePay));
                    props.overrideConfirmOrder(_applePay);
                }}>
                    <Image source={Images.applePayWhite} style={{ width: scaledWidth(14), height: scaledHeight(5) }} resizeMode="contain" />
                </TouchableOpacity>
            );
        }
    }

    const Row = (item) => {
        // console.log("PAYMENTS METHODS:::: ", item);
        if (item.gateway === 'APPLEPAY') {
            return;
        }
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

    const renderBankTransferDetails = () => {
        if (chosenMethod.id && chosenMethod.type === 'MANUAL' && chosenMethod.props.length > 0) {
            return (
                <View style={{ alignSelf: 'stretch' }}>
                    <View style={{ alignSelf: "stretch" }}>
                        {chosenMethod.props[0] ? <Text size={6.5} color="#141513" style={{ lineHeight: lineScale(8.5) }}>
                            {`${chosenMethod.props[0].label} : ${chosenMethod.props[0].value}`}
                        </Text> : null}
                        {chosenMethod.props[1] ? <View style={{ alignSelf: 'stretch', flexDirection: 'row' }}>
                            <Text size={6.5} color="#141513" style={{ lineHeight: lineScale(8.5) }}>
                                {`${chosenMethod.props[1].label} : ${chosenMethod.props[1].value}`}
                            </Text>
                            <TouchableOpacity activeOpacity={0.8} onPress={() => {
                                Clipboard.setString(`${chosenMethod.props[1].value}`);
                                ShowMessage(t('doneCopy'), 'info');
                            }} style={{ marginHorizontal: scale(6) }}>
                                <Icon name="copy-outline" type="Ionicons" color="#808080" size={8} />
                            </TouchableOpacity>
                        </View> : null}
                        {chosenMethod.props[2] ? <View style={{ alignSelf: 'stretch', flexDirection: 'row' }}>
                            <Text size={6.5} color="#141513" style={{ lineHeight: lineScale(8.5) }}>
                                {`${chosenMethod.props[2].label} : ${chosenMethod.props[2].value}`}
                            </Text>
                            <TouchableOpacity activeOpacity={0.8} onPress={() => {
                                Clipboard.setString(`${chosenMethod.props[2].value}`);
                                ShowMessage(t('doneCopy'), 'info');
                            }} style={{ marginHorizontal: scale(6) }}>
                                <Icon name="copy-outline" type="Ionicons" color="#808080" size={8} />
                            </TouchableOpacity>
                        </View> : null}
                        {chosenMethod.props[3] ? <Text size={6.5} color="#141513" style={{ lineHeight: lineScale(8.5) }}>
                            {`${chosenMethod.props[3].label} : ${chosenMethod.props[3].value}`}
                        </Text> : null}
                    </View>
                    <View style={{ alignSelf: 'stretch', marginBottom: scale(10) }}>
                        <TouchableOpacity activeOpacity={0.8} style={{
                            alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2", flex: 1, paddingVertical: scale(10),
                            backgroundColor: "white", paddingHorizontal: scale(10), flexDirection: 'row', alignItems: "center", marginTop: scale(6),
                            ...defaultStyles.elevationGame(0.1, "black", 10, 4)
                        }} onPress={() => {
                            setImagePickerVisible(true);
                        }}>
                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('uploadDocument')}</Text>
                        </TouchableOpacity>
                        {renderImages()}
                    </View>
                    <ImagePicker pdfPicker visible={imagePickerVisible} dismiss={() => {
                        setImagePickerVisible(false);
                    }} onDone={(res) => {
                        console.log("RES::::: ", res);
                        setImages([res]);
                        props.submitTransferFrom(res);
                        setImagePickerVisible(false);
                    }} />
                </View>
            );
        }
    }

    const renderImages = () => {
        if (images.length > 0) {
            let _images = images.map((item, index) => {
                return (
                    <View key={index} style={{ padding: scale(6) }}>
                        <TouchableOpacity activeOpacity={0.8} style={{
                            position: 'absolute', top: 0, left: 0, zIndex: 101,
                            backgroundColor: colors.highlight, alignItems: 'center', justifyContent: 'center', ...defaultStyles.circle(5)
                        }} onPress={() => {
                            let _images = [...images];
                            _images.splice(index, 1);
                            // setImages([..._images]);
                            // props.submitTransferFrom([..._images]);
                            setImages([]);
                            props.submitTransferFrom();

                        }}>
                            <Icon name="close" type="AntDesign" color="white" size={7} />
                        </TouchableOpacity>
                        <Image source={{ uri: item.uri }} style={{ borderRadius: 10, overflow: "hidden" }} resizeMode="stretch" equalSize={12} />
                    </View>
                );
            });
            return (
                <View style={{ flexDirection: 'row', flexWrap: "wrap", marginTop: scale(6) }}>
                    {_images}
                </View>
            )
        }
        return;
    }

    return (
        <View style={{
            marginTop: scale(10), marginHorizontal: scale(20),
            paddingTop: scale(6), alignSelf: 'stretch'
        }}>
            {renderPaymentDetails()}
            <Text bold size={8} style={{ lineHeight: lineScale(10), textAlign: 'center' }}>{t('choosePaymentMethod')}</Text>
            {renderApplePay()}

            <FlatList style={{ flex: 1, minHeight: scaledHeight(22) }} contentContainerStyle={{ marginTop: scale(10), marginBottom: scale(10) }}
                numColumns={3} ItemSeparatorComponent={<View style={{ marginVertical: scale(4) }} />}
                data={getPaymentMethodsWithoutApplePay()} keyExtractor={item => item.id}
                renderItem={({ item }) => Row(item)} showsVerticalScrollIndicator={false}
                ListEmptyComponent={loading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noResultsFound')} />} />

            {renderBankTransferDetails()}
        </View>
    );
}

export default PaymentMethods;