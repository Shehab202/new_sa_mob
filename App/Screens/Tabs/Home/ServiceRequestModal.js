import React, { Component, useEffect, useState } from 'react';
import { Text, Button, Image, Icon, RadioButton, Input, ImagePicker } from '../../../Components';
import { connect, useSelector } from 'react-redux';
import { Platform, View, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, TouchableWithoutFeedback, KeyboardAvoidingView } from 'react-native';
import { useQuery, useQueryClient } from 'react-query';
import axios from 'axios';
import { API_ENDPOINT, API_ENDPOINT1 } from '../../../configs';
import colors from '../../../Utils/colors';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import { useTranslation } from 'react-i18next';
import defaultStyles from '../../../Utils/defaultStyles';
import Images from '../../../Assets/Images';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { createCarRequestApi, createServiceRequestApi } from '../../../Utils/api';
import ShowMessage from '../../../Utils/ShowMessage';

const ServiceRequestModal = (props) => {
    const { i18n, t } = useTranslation();
    const queryClient = useQueryClient();
    const { rtl, token } = useSelector((state) => ({
        rtl: state.lang.rtl,
        token: state.auth.token
    }));
    const { serviceType, title } = props.route.params || {};
    const [type, setType] = useState();
    const [classId, setClassId] = useState();
    const [brandId, setBrandId] = useState();
    const [notes, setNotes] = useState();
    const [loading, setLoading] = useState(false);

    let validationSchema = yup.object({
        brand: yup.string().required(`${t('brand')} ${t('required1')}`),
        class: yup.string().required(`${t('class')} ${t('required1')}`),
        carType: yup.string().required(`${t('carType')} ${t('required')}`),
        description: yup.string().required(`${t('details')} ${t('required1')}`),
    });

    const formik = useFormik({
        initialValues: {
            service: serviceType,
            brand: '',
            class: '',
            carType: '',
            description: '',
        },
        validationSchema: validationSchema,
        onSubmit: (values) => {
            createCarRequest(values);
        }
    });

    const brand = useQuery(['getBrand'], getBrandFn);
    const carType = useQuery(['getType', classId], () => getCarTypeFn(classId));
    const carClass = useQuery(['getClass', brandId], () => getClassFn(brandId));

    async function getBrandFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/brands?limit=1000`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getCarTypeFn(classId) {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/car-types?limit=1000${classId ? `&class=${classId.id}` : ''}`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getClassFn(brandId) {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/classes?limit=1000${brandId ? `&brand=${brandId.id}` : ''}`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    const createCarRequest = (values) => {
        setLoading(true);
        console.log("VALUES:::: ", values);
        createServiceRequestApi(values).then(res => {
            // console.log("RES REQ:::: ", res);
            setLoading(false);
            props.navigation.navigate('RequestSuccessModal');
        }).catch(error => {
            setLoading(false);
            ShowMessage(error, 'fail');
        });
    }

    let renderBrands = () => {
        return (
            <View style={{ alignSelf: 'stretch', marginHorizontal: scale(20) }}>
                <View style={{
                    backgroundColor: "white", overflow: "hidden",
                    alignSelf: 'stretch', borderRadius: 15, borderWidth: 1, borderColor: "#D4D4D4"
                }}>
                    <TouchableOpacity style={{
                        alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                        justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                    }} activeOpacity={0.8} disabled={brand.isLoading} onPress={() => {
                        props.navigation.navigate("ListModal", {
                            data: brand.data, title: t('chooseBrand'), withSearch: true, typeP: brandId, onApply: async (type) => {
                                setBrandId(type);
                                await formik.setFieldValue('brand', type.id);
                                formik.setFieldTouched('brand', true);
                                formik.setFieldValue('class', '');
                                setClassId();
                                if (type === null) {
                                    queryClient.invalidateQueries('getType');
                                }
                                setType();
                                formik.setFieldValue('carType', '');
                            }
                        });
                    }}>
                        <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                            <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('brand')}</Text>
                            <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{brandId ? typeof brandId.name === 'object' ? rtl ? brandId.name.ar : brandId.name.en : brandId.name : t('chooseBrand')}</Text>
                        </View>
                        <View>
                            {brand.isLoading ? <ActivityIndicator color={colors.textSecondary} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />}
                        </View>
                    </TouchableOpacity>
                </View>
                {formik.touched.brand && formik.errors.brand ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.brand && formik.errors.brand}</Text> : null}
            </View>
        );
    }

    let renderClass = () => {
        return (
            <View style={{ alignSelf: 'stretch', marginHorizontal: scale(20), marginTop: scale(12) }}>
                <View style={{
                    backgroundColor: "white", overflow: "hidden",
                    alignSelf: 'stretch', borderRadius: 15, borderWidth: 1, borderColor: "#D4D4D4"
                }}>
                    <TouchableOpacity style={{
                        alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                        justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                    }} activeOpacity={0.8} disabled={carClass.isLoading} onPress={() => {
                        props.navigation.navigate("ListModal", {
                            data: carClass.data, title: t('chooseClass'), withSearch: true, typeP: classId, onApply: async (type) => {
                                setClassId(type);
                                await formik.setFieldValue('class', type.id);
                                formik.setFieldTouched('class', true);
                                setType();
                                formik.setFieldValue('carType', '');
                            }
                        });
                    }}>
                        <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                            <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('class')}</Text>
                            <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{classId ? typeof classId.name === 'object' ? rtl ? classId.name.ar : classId.name.en : classId.name : t('chooseClass')}</Text>
                        </View>
                        <View>
                            {carClass.isLoading ? <ActivityIndicator color={colors.textSecondary} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />}
                        </View>
                    </TouchableOpacity>
                </View>
                {formik.touched.class && formik.errors.class ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.class && formik.errors.class}</Text> : null}
            </View>
        );
    }

    let renderType = () => {
        return (
            <View style={{ alignSelf: 'stretch', marginHorizontal: scale(20), marginTop: scale(12) }}>
                <View style={{
                    backgroundColor: "white", overflow: "hidden",
                    alignSelf: 'stretch', borderRadius: 15, borderWidth: 1, borderColor: "#D4D4D4"
                }}>
                    <TouchableOpacity style={{
                        alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                        justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                    }} activeOpacity={0.8} disabled={carType.isLoading} onPress={() => {
                        props.navigation.navigate("ListModal", {
                            data: carType.data, title: t('chooseType'), typeP: type, onApply: async (type) => {
                                setType(type);
                                await formik.setFieldValue('carType', type.id);
                                formik.setFieldTouched('carType', true);
                            }
                        });
                    }}>
                        <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                            <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('carType')}</Text>
                            <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{type ? typeof type.name === 'object' ? rtl ? type.name.ar : type.name.en : type.name : t('chooseType')}</Text>
                        </View>
                        <View>
                            {carType.isLoading ? <ActivityIndicator color={colors.textSecondary} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />}
                        </View>
                    </TouchableOpacity>
                </View>
                {formik.touched.carType && formik.errors.carType ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.carType && formik.errors.carType}</Text> : null}
            </View>
        );
    }

    return (
        <KeyboardAvoidingView style={{ flex: 1, alignSelf: "stretch" }} behavior={Platform.OS === 'ios' ? "padding" : "height"}>
            <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.7)" }}>
                <TouchableWithoutFeedback style={{ flex: 1 }} onPress={() => {
                    props.navigation.pop();
                }}>
                    <View style={{ flex: 1 }} />
                </TouchableWithoutFeedback>

                <View style={{ justifyContent: "flex-end" }}>

                    <View style={{ alignSelf: 'stretch', alignItems: "center", paddingVertical: scale(8) }} />

                    <TouchableOpacity style={{
                        alignSelf: 'center', alignItems: 'center', justifyContent: 'center', position: 'absolute',
                        top: 0, backgroundColor: "#EDEDED", elevation: 2, zIndex: 401, ...defaultStyles.circle(9),
                    }} activeOpacity={0.8} onPress={() => {
                        props.navigation.pop();
                    }}>
                        <Icon name="close" type="Ionicons" color={"#919BA9"} size={11} />
                    </TouchableOpacity>

                    <View style={{
                        backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20,
                        paddingTop: scale(25)
                    }}>
                        <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', paddingBottom: scale(14), paddingTop: scale(4) }}>
                            <Text bold size={8} style={{ textAlign: 'center', alignSelf: "center", lineHeight: lineScale(10), paddingBottom: scale(6) }}>{title ? title : t('carSell')}</Text>

                            <ScrollView showsVerticalScrollIndicator={false} style={{ alignSelf: "stretch", maxHeight: Platform.OS === 'ios' ? scaledHeight(65) : scaledHeight(75) }}
                                contentContainerStyle={{ marginTop: scale(6), paddingBottom: scale(12) }}>
                                {renderBrands()}
                                {renderClass()}
                                {renderType()}

                                <View style={{
                                    alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                    backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(12), marginHorizontal: scale(20), height: scaledHeight(20),
                                }}>
                                    <View style={{ flex: 1 }}>
                                        <Input {...formik} name="description" containerStyle={{ alignSelf: 'stretch', marginTop: scale(5) }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                            onChangeText={formik.handleChange('description')} blur={formik.handleBlur('description')} placeholder={t('writeDetailsHere')} multiline cursorColor="black"
                                            style={{ color: "black", textAlignVertical: "top", height: scaledHeight(10), paddingTop: 0 }} />
                                    </View>
                                </View>
                                {formik.touched.description && formik.errors.description ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(24) }}>{formik.touched.description && formik.errors.description}</Text> : null}
                            </ScrollView>
                        </View>

                        <View style={{
                            alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                            shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                            shadowColor: '#000000',
                            shadowRadius: 10,
                            shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                        }}>
                            <Button title={t('send')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2} loading={loading}
                                style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }}
                                onPress={formik.handleSubmit} />
                        </View>
                    </View>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

export default ServiceRequestModal;
