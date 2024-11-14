import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, KeyboardAvoidingView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import ShowMessage from '../../Utils/ShowMessage';
import AddressMap from './AddressMap';
import { Formik, useFormik } from 'formik';
import * as yup from 'yup';
import { getCityListApi, getCountryListApi } from '../../Utils/api';
import { useQuery, useQueryClient } from 'react-query';
import axios from 'axios';
import { API_ENDPOINT } from '../../configs';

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
    const [loaction, setLocation] = useState({ latitude: data ? data.latitude : 24.7280, longitude: data ? data.longitude : 46.7230 });
    const [cityId, setCityId] = useState(data ? data.city : null);
    const [districtId, setDistrictId] = useState(data ? data.district : null);

    const city = useQuery(['getCity'], getCityFn);
    const district = useQuery(['getDistrict', cityId], () => getDistrictFn(cityId));

    async function getCityFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT}/country?all=true&type=ADDRESS`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getDistrictFn(cityId) {
        try {
            let response = await axios.get(`${API_ENDPOINT}/city?all=true${cityId ? `&country=${cityId.id}` : ''}`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    let validationSchema = yup.object({
        address: yup.string().required(`${t('addressName')} ${t('required')}`),
        city: yup.string().required(`${t('governorate')} ${t('required1')}`),
        district: yup.string().required(`${t('district')} ${t('required1')}`),
        street: yup.string().required(`${t('street')} ${t('required')}`),
        buildingNo: yup.string().required(`${t('buildingNo')} ${t('required')}`),
        floorNo: yup.string().required(`${t('floorNo')} ${t('required')}`),
    });

    let submit = (values) => {

    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={edit ? t('Edit address') : t('Add a new address')} />
            <View style={{ flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20 }}>

                <Formik initialValues={{
                    address: data ? data.address : '', city: data ? data.city.id : '',
                    district: data ? data.district.id : '', street: data ? data.street : '', buildingNo: data ? data.buildingNo : '', floorNo: data ? data.floorNo : ''
                }} validationSchema={validationSchema} onSubmit={(values) => {
                    submit(values);
                }}>
                    {form => (
                        <KeyboardAvoidingView style={{ flex: 1 }} enabled={Platform.OS === 'ios'} behavior="padding">
                            <>
                                <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
                                    <AddressMap edit={true} location={loaction} onLocationChange={(location) => {
                                        setLoading(location);
                                    }} />
                                    <View style={{ flex: 1, alignSelf: "stretch", marginHorizontal: scale(20), paddingBottom: scale(6) }}>
                                        <View style={{
                                            alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                            backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(10),
                                        }}>
                                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('addressName')}</Text>
                                            <Input {...form} name="address" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4), flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                onChangeText={form.handleChange('address')} onBlur={form.handleBlur('address')} placeholder={t('addressName')} cursorColor="black" style={{ color: "black" }} value={form.values.address} />
                                        </View>
                                        {form.touched.address && form.errors.address ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{form.touched.address && form.errors.address}</Text> : null}

                                        <View style={{ flexDirection: 'row', alignItems: "center", marginTop: scale(10) }}>
                                            <View style={{
                                                backgroundColor: "white", overflow: "hidden", flex: 1,
                                                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#D4D4D4"
                                            }}>
                                                <TouchableOpacity style={{
                                                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                                                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                                                }} activeOpacity={0.8} onPress={() => {
                                                    props.navigation.navigate("ListModal", {
                                                        data: city.data, title: t('chooseGovernorate'), typeP: cityId, onApply: (type) => {
                                                            setCityId(type);
                                                            setDistrictId();
                                                            form.setFieldValue('city', type.id);
                                                            queryClient.invalidateQueries('getDistrict');
                                                        }
                                                    });
                                                }}>
                                                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                                                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('governorate')}</Text>
                                                        <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{cityId ? typeof cityId.name === 'object' ? rtl ? cityId.name.ar : cityId.name.en : cityId.name : t('chooseGovernorate')}</Text>
                                                    </View>
                                                    <View>
                                                        <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />
                                                    </View>
                                                </TouchableOpacity>
                                            </View>
                                            <View style={{ paddingHorizontal: scale(3) }} />
                                            <View style={{
                                                backgroundColor: "white", overflow: "hidden", flex: 1,
                                                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#D4D4D4"
                                            }}>
                                                <TouchableOpacity style={{
                                                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                                                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                                                }} activeOpacity={0.8} onPress={() => {
                                                    props.navigation.navigate("ListModal", {
                                                        data: district.data, title: t('chooseDistrict'), typeP: districtId, onApply: (type) => {
                                                            setDistrictId(type);
                                                            form.setFieldValue('district', type.id);
                                                        }
                                                    });
                                                }}>
                                                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                                                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('district')}</Text>
                                                        <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{districtId ? typeof districtId.name === 'object' ? rtl ? districtId.name.ar : districtId.name.en : districtId.name : t('chooseDistrict')}</Text>
                                                    </View>
                                                    <View>
                                                        <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />
                                                    </View>
                                                </TouchableOpacity>
                                            </View>
                                        </View>

                                        <View style={{ flexDirection: 'row', alignItems: "center" }}>
                                            <View style={{ flex: 0.5 }}>
                                                {form.touched.city && form.errors.city ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{form.touched.city && form.errors.city}</Text> : null}
                                            </View>
                                            <View style={{ flex: 0.5 }}>
                                                {form.touched.district && form.errors.district ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{form.touched.district && form.errors.district}</Text> : null}
                                            </View>
                                        </View>

                                        <View style={{
                                            alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                            backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(10),
                                        }}>
                                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('street')}</Text>
                                            <Input {...form} name="street" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4), flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                onChangeText={form.handleChange('street')} onBlur={form.handleBlur('street')} placeholder={t('street')} cursorColor="black" style={{ color: "black" }} value={form.values.street} />
                                        </View>
                                        {form.touched.street && form.errors.street ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{form.touched.street && form.errors.street}</Text> : null}

                                        <View style={{ flexDirection: 'row', alignItems: "center", marginTop: scale(2) }}>
                                            <View style={{ alignSelf: "stretch", flex: 1 }}>
                                                <View style={{
                                                    alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                                    backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(10),
                                                }}>
                                                    <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('buildingNo')}</Text>
                                                    <Input {...form} name="buildingNo" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4), flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                        onChangeText={form.handleChange('buildingNo')} onBlur={form.handleBlur('buildingNo')} placeholder={t('buildingNo')} cursorColor="black" style={{ color: "black" }} value={`${form.values.buildingNo}`} />
                                                </View>
                                                {form.touched.buildingNo && form.errors.buildingNo ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{form.touched.buildingNo && form.errors.buildingNo}</Text> : null}
                                            </View>
                                            <View style={{ paddingHorizontal: scale(3) }} />
                                            <View style={{ alignSelf: "stretch", flex: 1 }}>
                                                <View style={{
                                                    alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                                    backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(10),
                                                }}>
                                                    <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('floorNo')}</Text>
                                                    <Input {...form} name="floorNo" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4), flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                        onChangeText={form.handleChange('floorNo')} onBlur={form.handleBlur('floorNo')} placeholder={t('floorNo')} cursorColor="black" style={{ color: "black" }} value={`${form.values.floorNo}`} />
                                                </View>
                                                {form.touched.floorNo && form.errors.floorNo ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{form.touched.floorNo && form.errors.floorNo}</Text> : null}
                                            </View>
                                        </View>
                                    </View>
                                </ScrollView>
                                <View style={{
                                    alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                                    shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                                    shadowColor: '#000000',
                                    shadowRadius: 10,
                                    shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                                }}>
                                    <Button title={edit ? t('save') : t('add')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                                        style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }}
                                        onPress={form.handleSubmit} />
                                </View>
                            </>
                        </KeyboardAvoidingView>
                    )}
                </Formik>
            </View>
        </View>
    );
}

export default AddAddress;