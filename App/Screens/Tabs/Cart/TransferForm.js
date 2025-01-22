import { useFormik } from 'formik';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Icon, Image, RadioButton, Text, Input, LottieLoading, Empty } from '../../../Components';
import { API_ENDPOINT, API_ENDPOINT1, PHONE_REG_EXP } from '../../../configs';
import { clearCart } from '../../../Redux/cart';
import { getPaymentMethodsApi } from '../../../Utils/api';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import * as yup from 'yup';
import CountryPicker, { Flag } from 'react-native-country-picker-modal';
import DatePicker from 'react-native-date-picker'
import moment from 'moment';

const TransferForm = (props) => {
    const { t } = useTranslation();
    const { submitTransferFrom } = props;
    const { formList, rtl } = useSelector((state) => ({
        formList: state.list.formList,
        rtl: state.lang.rtl
    }))
    const [country, setCountry] = useState({ countryCode: 'SA', cca2: '966', flag: 'flag-sa' });
    const [countryModalVisible, setCountryModalVisible] = useState(false);
    const [dateModalVisible, setDateModalVisible] = useState(false);

    let validationSchema = yup.object({
        name: yup.string().required(`${t('transfererName')} ${t('required')}`),
        price: yup.string().required(`${t('The amount')} ${t('required')}`),
        bankName: yup.string().required(`${t('bankName')} ${t('required')}`),
        transferDate: yup.string().required(`${t('transferDate')} ${t('required')}`),
        phone: yup.string().matches(PHONE_REG_EXP, `${t('Telephone number')} ${t('not_valid')}`).required(`${t('Telephone number')} ${t('required')}`),
    });

    const formik = useFormik({
        initialValues: {
            name: '',
            price: '',
            bankName: '',
            transferDate: '',
            phone: '',
        },
        validationSchema: validationSchema,
        onSubmit: (values) => {
            let data = { ...values, phone: `+${country.cca2}${values.phone}`, price: parseFloat(values.price) };
            submitTransferFrom(data);
        }
    });

    useEffect(() => {
        formik.handleSubmit();
    }, [formList]);

    return (
        <View style={{
            marginTop: scale(10), borderTopColor: "#E9E9E9", marginBottom: scale(10),
            borderTopWidth: 1, paddingTop: scale(8)
        }}>
            <Text bold size={8} style={{ lineHeight: lineScale(10) }}>{t('transfererData')}</Text>

            <View style={{
                alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(10),
            }}>
                <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('transfererName')}</Text>
                <Input {...formik} name="name" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4), flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                    onChangeText={formik.handleChange('name')} onBlur={formik.handleBlur('name')} placeholder={t('transfererName')} cursorColor="black" style={{ color: "black" }} value={formik.values.name} />
            </View>
            {formik.touched.name && formik.errors.name ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.name && formik.errors.name}</Text> : null}

            <View style={{
                alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(10),
            }}>
                <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('The amount')}</Text>
                <Input {...formik} name="price" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4), flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                    onChangeText={formik.handleChange('price')} onBlur={formik.handleBlur('price')} placeholder={t('The amount')} cursorColor="black" style={{ color: "black" }} value={formik.values.price} keyboardType="number-pad" />
            </View>
            {formik.touched.price && formik.errors.price ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.price && formik.errors.price}</Text> : null}

            <View style={{ flexDirection: 'row', alignItems: "center", marginTop: scale(10) }}>
                <View style={{
                    alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                    backgroundColor: "white", paddingHorizontal: scale(10), flex: 1,
                }}>
                    <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('bankName')}</Text>
                    <Input {...formik} name="bankName" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4), flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                        onChangeText={formik.handleChange('bankName')} onBlur={formik.handleBlur('bankName')} placeholder={t('bankName')} cursorColor="black" style={{ color: "black" }} value={formik.values.bankName} />
                </View>

                <View style={{ marginHorizontal: scale(3) }} />

                <TouchableOpacity activeOpacity={0.8} style={{
                    alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2", flex: 1,
                    backgroundColor: "white", paddingHorizontal: scale(10), flexDirection: 'row', alignItems: "center"
                }} onPress={() => {
                    setDateModalVisible(true);
                }}>
                    <View style={{ flex: 1, justifyContent: "center" }}>
                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('transferDate')}</Text>
                        {formik.values.transferDate ? <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }}>{moment(formik.values.transferDate).format('DD/MM/YYYY')}</Text> : null}
                    </View>
                    <Icon name="calendar" type="AntDesign" color={colors.textSecondary} size={9} />
                </TouchableOpacity>
            </View>

            <View style={{ flexDirection: 'row' }}>
                <View style={{ width: scaledWidth(48) }}>
                    {formik.touched.bankName && formik.errors.bankName ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.bankName && formik.errors.bankName}</Text> : null}
                </View>
                {formik.touched.transferDate && formik.errors.transferDate ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.transferDate && formik.errors.transferDate}</Text> : null}
            </View>

            <View style={{
                alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(10),
            }}>
                    <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('Telephone number')}</Text>
                    <View style={{ flex: 1, flexDirection: rtl ? 'row' : 'row-reverse' }}>
                        <Input {...formik} name="phone" containerStyle={{ flex: 1, alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4) }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                            onChangeText={formik.handleChange('phone')} keyboardType="number-pad" onBlur={formik.handleBlur('phone')} placeholder={"123456789"} cursorColor="black" style={{ color: "black" }} value={formik.values.phone} />

                        <TouchableOpacity style={{ flexDirection: rtl ? 'row-reverse' : 'row', alignItems: 'center', marginTop: -scale(Platform.OS === 'ios' ? 2 : 8) }} onPress={() => setCountryModalVisible(true)}>
                            <Flag countryCode={(country.countryCode).toUpperCase()} flagSize={responsiveFontSize(9)} />
                            <Text color={colors.textSecondary} size={6.5} style={{ marginBottom: scale(2) }}>{`+`}</Text>
                            <Text color={colors.textSecondary} size={6.5} style={{ marginBottom: scale(2) }}>{`${country.cca2}`}</Text>
                            <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={9} style={{ marginTop: scale(Platform.OS === 'ios' ? 0 : 2) }} />
                        </TouchableOpacity>
                    </View>
            </View>
            {formik.touched.phone && formik.errors.phone ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.phone && formik.errors.phone}</Text> : null}

            {countryModalVisible && <CountryPicker visible={countryModalVisible} withFilter={true} countryCode={country.countryCode} onClose={() => { setCountryModalVisible(false) }}
                onSelect={(data) => {
                    setCountry({ countryCode: data.cca2, cca2: data.callingCode[0], flag: data.flag });
                }} excludeCountries={['AQ', 'IL']} />}

            <DatePicker
                modal
                open={dateModalVisible}
                date={new Date()}
                mode="date"
                onConfirm={(date) => {
                    setDateModalVisible(false);
                    console.log("DATE:::: ", date);
                    formik.setFieldValue('transferDate', date)
                    // setDate(date)
                }}
                onCancel={() => {
                    setDateModalVisible(false);
                }}
            />
        </View>
    );
}

export default TransferForm;