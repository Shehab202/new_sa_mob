import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, KeyboardAvoidingView, ActivityIndicator, BackHandler } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import ShowMessage from '../../Utils/ShowMessage';
import AddressMap from './AddressMap';
import { Formik, useFormik } from 'formik';
import * as yup from 'yup';
import { createAddressApi, getCityListApi, getCountryListApi, updateAddressApi } from '../../Utils/api';
import { useQuery, useQueryClient } from 'react-query';
import axios from 'axios';
import { API_ENDPOINT, API_ENDPOINT1, PHONE_REG_EXP } from '../../configs';
import CountryPicker, { Flag } from 'react-native-country-picker-modal';
import { appendAddress, updateAddressStorage } from '../../Redux/address';
import libphonenumbers from 'libphonenumbers';
import { useIsFocused } from '@react-navigation/native';

const AddAddress = (props) => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const queryClient = useQueryClient();
    const { user, rtl } = useSelector((state) => ({
        user: state.auth.user,
        rtl: state.lang.rtl,
    }));
    const { edit, data } = props.route.params ?? {};
    const [loading, setLoading] = useState(false);
    const [location, setLocation] = useState({ lat: data ? data.lat : 24.7280, long: data ? data.long : 46.7230 });
    const [countryId, setCountryId] = useState(data ? data.country : null);
    const [cityId, setCityId] = useState(data ? data.city : null);
    const [regionId, setRegionId] = useState(data ? data.region : null);
    const [countryModal, setCountryModal] = useState({ countryCode: 'SA', cca2: '966', flag: 'flag-sa' });
    const [countryModalVisible, setCountryModalVisible] = useState(false);
    const [phoneEdit, setPhoneEdit] = useState('');
    const [isFocused, setIsFocused] = useState(true);

    const country = useQuery(['getCountry'], getCountryFn);
    const city = useQuery(['getCity', countryId], () => getCityFn(countryId));
    const region = useQuery(['getRegion', cityId], () => getRegionFn(cityId));

    useEffect(() => {
        if (edit) {
            getPhoneCodeAndCCA2();
        }
        BackHandler.addEventListener("hardwareBackPress", onBackPress);
        return () => {
            BackHandler.removeEventListener("hardwareBackPress", onBackPress);
        }
    }, []);

    const onBackPress = () => {
        setIsFocused(false);
        setTimeout(() => {
            props.navigation.goBack();
        }, 70);
        return true;
    }

    const getPhoneCodeAndCCA2 = () => {
        try {
            const phoneUtil = libphonenumbers.PhoneNumberUtil.getInstance();
            const number = phoneUtil.parseAndKeepRawInput(data.phone);
            // console.log("COUTNRY CODE::: ", number.getCountryCode());
            // console.log("COUNTRY CCA2:: ", phoneUtil.getRegionCodeForNumber(number));
            // console.log("PARSE::: ", number.getNationalNumber())
            setPhoneEdit(number.getNationalNumber());
            setCountryModal({ countryCode: `${phoneUtil.getRegionCodeForNumber(number)}`, cca2: `${number.getCountryCode()}`, flag: `flag-${phoneUtil.getRegionCodeForNumber(number)}` });
        }
        catch (error) {
            console.log("ERROR GET COUNTRY CODE DATA:::", error);
            setPhoneEdit(data.phone);
        }
    }

    async function getCountryFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/countries?limit=100`);
            return response.data.data;
        }
        catch (error) {
            // console.log("ERROR COUNTRY::: ", error);
            throw new Error(error);
        }
    }

    async function getCityFn(countryId) {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/cities?limit=100${countryId ? `&country=${countryId.id}` : ''}`);
            // console.log("RESPONSE CITY::: ", response);
            return response.data.data;
        }
        catch (error) {
            // console.log("ERROR CITY::: ", error);
            throw new Error(error);
        }
    }

    async function getRegionFn(cityId) {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/regions?limit=100${cityId ? `&city=${cityId.id}` : ''}`);
            return response.data.data;
        }
        catch (error) {
            // console.log("ERROR REGION::: ", error);
            throw new Error(error);
        }
    }

    let validationSchema = yup.object({
        name: yup.string().required(`${t('addressName')} ${t('required')}`),
        country: yup.string().required(`${t('country')} ${t('required1')}`),
        city: yup.string().required(`${t('city')} ${t('required1')}`),
        region: yup.string().required(`${t('district')} ${t('required1')}`),
        street: yup.string().required(`${t('street')} ${t('required')}`),
        phone: yup.string().matches(PHONE_REG_EXP, `${t('Telephone number')} ${t('not_valid')}`).required(`${t('Telephone number')} ${t('required')}`),
    });

    let submit = (values) => {
        let _values = { ...values };
        _values.lat = location.lat;
        _values.long = location.long;
        _values.phone = `+${countryModal.cca2}${values.phone}`;
        console.log("VALUES:::: ", _values);
        setLoading(true);
        if (edit) {
            // console.log("ID::: ", data.id);
            updateAddressApi(data.id, _values).then(res => {
                updateAddressStorage(data.id, res.data);
                setLoading(false);
                ShowMessage(t('Done edit address successfully'), 'success');
            }).catch(error => {
                console.log("ERROR::: ", error);
                ShowMessage(error, 'fail');
                setLoading(false);
            });
        }
        else {
            createAddressApi(_values).then(res => {
                dispatch(appendAddress(res.data));
                setLoading(false);
                ShowMessage(t('Done add address successfully'), 'success');
                props.navigation.pop();
            }).catch(error => {
                console.log("ERROR::: ", error);
                ShowMessage(error, 'fail');
                setLoading(false);
            });
        }
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={edit ? t('Edit address') : t('Add a new address')} overrideBack={() => {
                onBackPress();
            }} />
            <KeyboardAvoidingView style={{ flex: 1 }} enabled={Platform.OS === 'ios'} behavior="padding">
                <View style={{ flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20 }}>

                    {(edit && phoneEdit) || !edit ? <Formik initialValues={{
                        name: data ? data.name : '', country: data ? data.country.id : '', city: data ? data.city.id : '',
                        region: data ? data.region.id : '', street: data ? data.street : '',
                        phone: data ? `${phoneEdit}` : '',
                    }} validationSchema={validationSchema} onSubmit={(values) => {
                        submit(values);
                    }}>
                        {form => (
                            <>
                                <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
                                    {isFocused ? <AddressMap edit={edit} location={location} onLocationChange={(location) => {
                                        setLocation(location);
                                    }} /> : null}
                                    <View style={{ flex: 1, alignSelf: "stretch", marginHorizontal: scale(20), paddingBottom: scale(6) }}>
                                        <View style={{
                                            alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                            backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(10),
                                        }}>
                                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('addressName')}</Text>
                                            <Input {...form} name="name" containerStyle={{ alignSelf: 'stretch', flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                onChangeText={form.handleChange('name')} onBlur={form.handleBlur('name')} placeholder={t('addressName')} cursorColor="black" style={{ color: "black" }} value={form.values.name} />
                                        </View>
                                        {form.touched.name && form.errors.name ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{form.touched.name && form.errors.name}</Text> : null}

                                        <View style={{
                                            backgroundColor: "white", overflow: "hidden",
                                            alignSelf: 'stretch', borderRadius: 15, marginTop: scale(10), borderWidth: 1, borderColor: "#E2E2E2"
                                        }}>
                                            <TouchableOpacity style={{
                                                alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                                                justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                                            }} disabled={country.isFetching} activeOpacity={0.8} onPress={() => {
                                                props.navigation.navigate("ListModal", {
                                                    data: country.data, title: t('Choose your country'), typeP: countryId, onApply: (type) => {
                                                        setCountryId(type)
                                                        setCityId();
                                                        setRegionId();
                                                        form.setFieldValue('country', type.id);
                                                        queryClient.invalidateQueries('getCity');
                                                        queryClient.invalidateQueries('getRegion');
                                                    }
                                                });
                                            }}>
                                                <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                                                    <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('country')}</Text>
                                                    <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{countryId ? typeof countryId.name === 'object' ? rtl ? countryId.name.ar : countryId.name.en : countryId.name : t('Choose your country')}</Text>
                                                </View>
                                                <View>
                                                    {country.isFetching ? <ActivityIndicator color={colors.textSecondary} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />}
                                                </View>
                                            </TouchableOpacity>
                                        </View>
                                        {form.touched.country && form.errors.country ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{form.touched.country && form.errors.country}</Text> : null}

                                        <View style={{ flexDirection: 'row', alignItems: "center", marginTop: scale(10) }}>
                                            <View style={{
                                                backgroundColor: "white", overflow: "hidden", flex: 1,
                                                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#E2E2E2"
                                            }}>
                                                <TouchableOpacity style={{
                                                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                                                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                                                }} disabled={city.isFetching} activeOpacity={0.8} onPress={() => {
                                                    props.navigation.navigate("ListModal", {
                                                        data: city.data, title: t('chooseGovernorate'), withSearch: true, typeP: cityId, onApply: (type) => {
                                                            setCityId(type);
                                                            setRegionId();
                                                            form.setFieldValue('city', type.id);
                                                            queryClient.invalidateQueries('getRegion');
                                                        }
                                                    });
                                                }}>
                                                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                                                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('city')}</Text>
                                                        <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{cityId ? typeof cityId.name === 'object' ? rtl ? cityId.name.ar : cityId.name.en : cityId.name : t('Choose a city')}</Text>
                                                    </View>
                                                    <View>
                                                        {city.isFetching ? <ActivityIndicator color={colors.textSecondary} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />}
                                                    </View>
                                                </TouchableOpacity>
                                            </View>
                                            <View style={{ paddingHorizontal: scale(3) }} />
                                            <View style={{
                                                backgroundColor: "white", overflow: "hidden", flex: 1,
                                                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#E2E2E2"
                                            }}>
                                                <TouchableOpacity style={{
                                                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                                                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                                                }} disabled={region.isFetching} activeOpacity={0.8} onPress={() => {
                                                    props.navigation.navigate("ListModal", {
                                                        data: region.data, title: t('chooseDistrict'), withSearch: true, typeP: regionId, onApply: (type) => {
                                                            setRegionId(type);
                                                            form.setFieldValue('region', type.id);
                                                        }
                                                    });
                                                }}>
                                                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                                                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('district')}</Text>
                                                        <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{regionId ? typeof regionId.name === 'object' ? rtl ? regionId.name.ar : regionId.name.en : regionId.name : t('chooseDistrict')}</Text>
                                                    </View>
                                                    <View>
                                                        {region.isFetching ? <ActivityIndicator color={colors.textSecondary} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />}
                                                    </View>
                                                </TouchableOpacity>
                                            </View>
                                        </View>

                                        <View style={{ flexDirection: 'row', alignItems: "center" }}>
                                            <View style={{ flex: 0.5 }}>
                                                {form.touched.city && form.errors.city ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{form.touched.city && form.errors.city}</Text> : null}
                                            </View>
                                            <View style={{ flex: 0.5 }}>
                                                {form.touched.region && form.errors.region ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{form.touched.region && form.errors.region}</Text> : null}
                                            </View>
                                        </View>

                                        <View style={{
                                            alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                            backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(10),
                                        }}>
                                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('detailedAddress')}</Text>
                                            <Input {...form} name="street" containerStyle={{ alignSelf: 'stretch', flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                onChangeText={form.handleChange('street')} onBlur={form.handleBlur('street')} placeholder={t('detailedAddress')} cursorColor="black" style={{ color: "black" }} value={form.values.street} />
                                        </View>
                                        {form.touched.street && form.errors.street ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{form.touched.street && form.errors.street}</Text> : null}

                                        <View style={{
                                            alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                            backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(10),
                                        }}>
                                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('Telephone number')}</Text>
                                            <View style={{ flex: 1, flexDirection: rtl ? 'row' : 'row-reverse' }}>
                                                <Input {...form} name="phone" containerStyle={{ flex: 1, alignSelf: 'stretch', }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                    onChangeText={form.handleChange('phone')} keyboardType="number-pad" onBlur={form.handleBlur('phone')} placeholder={"123456789"} cursorColor="black" style={{ color: "black" }} value={form.values.phone} />

                                                <TouchableOpacity style={{ flexDirection: rtl ? 'row-reverse' : 'row', alignItems: 'center', marginTop: -scale(Platform.OS === 'ios' ? 2 : 8) }} onPress={() => setCountryModalVisible(true)}>
                                                    <Flag countryCode={(countryModal.countryCode).toUpperCase()} flagSize={responsiveFontSize(9)} />
                                                    <Text color={colors.textSecondary} size={6.5} style={{ marginBottom: scale(2) }}>{`+`}</Text>
                                                    <Text color={colors.textSecondary} size={6.5} style={{ marginBottom: scale(2) }}>{`${countryModal.cca2}`}</Text>
                                                    <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={9} style={{ marginTop: scale(Platform.OS === 'ios' ? 0 : 2) }} />
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                        {form.touched.phone && form.errors.phone ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{form.touched.phone && form.errors.phone}</Text> : null}

                                    </View>
                                </ScrollView>
                                <View style={{
                                    alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                                    shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                                    shadowColor: '#000000',
                                    shadowRadius: 10,
                                    shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                                }}>
                                    <Button title={edit ? t('save') : t('add')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2} loading={loading}
                                        style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }}
                                        onPress={form.handleSubmit} />
                                </View>
                            </>
                        )}
                    </Formik> : null}
                    {countryModalVisible && <CountryPicker visible={countryModalVisible} withFilter={true} countryCode={countryModal.countryCode} onClose={() => { setCountryModalVisible(false) }}
                        onSelect={(data) => {
                            setCountryModal({ countryCode: data.cca2, cca2: data.callingCode[0], flag: data.flag });
                        }} excludeCountries={['AQ', 'IL']} />}
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}

export default AddAddress;