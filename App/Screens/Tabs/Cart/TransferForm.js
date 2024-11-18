import { useFormik } from 'formik';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Icon, Image, RadioButton, Text, Input, LottieLoading, Empty } from '../../../Components';
import { API_ENDPOINT, API_ENDPOINT1 } from '../../../configs';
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
    const [country, setCountry] = useState({ countryCode: 'SA', cca2: '966', flag: 'flag-sa' });
    const [countryModalVisible, setCountryModalVisible] = useState(false);
    const [dateModalVisible, setDateModalVisible] = useState(false);

    const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

    let validationSchema = yup.object({
        transfererName: yup.string().required(`${t('transfererName')} ${t('required')}`),
        price: yup.string().required(`${t('The amount')} ${t('required')}`),
        bankName: yup.string().required(`${t('bankName')} ${t('required')}`),
        date: yup.string().required(`${t('transferDate')} ${t('required')}`),
        phone: yup.string().matches(phoneRegExp, `${t('Telephone number')} ${t('not_valid')}`).required(`${t('Telephone number')} ${t('required')}`),
    });

    const formik = useFormik({
        initialValues: {
            transfererName: '',
            price: '',
            bankName: '',
            date: '',
            phone: '',
        },
        validationSchema: validationSchema,
        onSubmit: (values) => {

        }
    });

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
                <Input {...formik} name="transfererName" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4), flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                    onChangeText={formik.handleChange('transfererName')} onBlur={formik.handleBlur('transfererName')} placeholder={t('transfererName')} cursorColor="black" style={{ color: "black" }} value={formik.values.transfererName} />
            </View>
            {formik.touched.transfererName && formik.errors.transfererName ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.transfererName && formik.errors.transfererName}</Text> : null}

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
                        {formik.values.date ? <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }}>{formik.values.date}</Text> : null}
                    </View>
                    <Icon name="calendar" type="AntDesign" color={colors.textSecondary} size={9} />
                </TouchableOpacity>
            </View>

            <View style={{
                alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(10), flexDirection: 'row'
            }}>
                <View style={{ flex: 1 }}>
                    <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('Telephone number')}</Text>
                    <Input {...formik} name="phone" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4) }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                        onChangeText={formik.handleChange('phone')} keyboardType="number-pad" onBlur={formik.handleBlur('phone')} placeholder={"123456789"} cursorColor="black" style={{ color: "black" }} value={formik.values.phone} />
                </View>
                <TouchableOpacity style={{ flexDirection: 'row-reverse', alignItems: 'center' }} onPress={() => setCountryModalVisible(true)}>
                    <Flag countryCode={(country.countryCode).toUpperCase()} flagSize={responsiveFontSize(9)} flagStyle={{ width: scaledWidth(7), marginEnd: 0, marginStart: 0, marginBottom: 2 }} />
                    <Text color={colors.textSecondary} size={6.5}>{`+`}</Text>
                    <Text color={colors.textSecondary} size={6.5}>{`${country.cca2}`}</Text>
                    <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={9} />
                </TouchableOpacity>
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
                    formik.setFieldValue('date', moment(date).format('DD/MM/YYYY'))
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