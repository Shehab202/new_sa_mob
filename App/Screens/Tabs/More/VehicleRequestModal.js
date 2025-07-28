import React, { Component, useEffect, useState } from 'react';
import { Text, Button, Image, Icon, RadioButton, Input, ImagePicker } from '../../../Components';
import { connect, useDispatch, useSelector } from 'react-redux';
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
import { createCarRequestApi } from '../../../Utils/api';
import ShowMessage from '../../../Utils/ShowMessage';
import { refresh } from '../../../Redux/list';

const VehicleRequestModal = (props) => {
    const { i18n, t } = useTranslation();
    const queryClient = useQueryClient();
    const { rtl, token } = useSelector((state) => ({
        rtl: state.lang.rtl,
        token: state.auth.token
    }));
    const { requestType, title } = props.route.params || {};
    const [type, setType] = useState();
    const [classId, setClassId] = useState();
    const [brandId, setBrandId] = useState();
    const [modelId, setModelId] = useState();
    const [strTypeId, setStrTypeId] = useState();
    const [status, setStatus] = useState();
    const [inColorId, setInColorId] = useState();
    const [extColorId, setExtColorId] = useState();
    const [price, setPrice] = useState();
    const [notes, setNotes] = useState();
    const [imagePickerVisible, setImagePickerVisible] = useState(false);
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    
    const dispatch = useDispatch();

    let validationSchema = yup.object({
        brand: yup.string().required(`${t('brand')} ${t('required1')}`),
        class: yup.string().required(`${t('class')} ${t('required1')}`),
        carType: yup.string().required(`${t('carType')} ${t('required')}`),
        model: yup.string().required(`${t('model')} ${t('required')}`),
        carStatus: yup.string().required(`${t('status')} ${t('required1')}`),
        structureType: yup.string().required(`${t('structureType')} ${t('required')}`),
        interiorColor: yup.string().required(`${t('inColor')} ${t('required')}`),
        exteriorColor: yup.string().required(`${t('extColor')} ${t('required')}`),
        price: yup.string().required(`${t('price')} ${t('required')}`),
        description: yup.string().required(`${t('details')} ${t('required1')}`),
    });

    const formik = useFormik({
        initialValues: {
            type: requestType,
            brand: '',
            class: '',
            carType: '',
            model: '',
            carStatus: '',
            structureType: '',
            interiorColor: '',
            exteriorColor: '',
            price: '',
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
    const model = useQuery('getModel', getModelFn);
    const strType = useQuery('getStrType', getStrTypeFn);
    const inColor = useQuery(['getInColor'], getInColorFn);
    const extColor = useQuery(['getExtColor'], getExtColorFn);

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

    async function getModelFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/models?limit=1000`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getStrTypeFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/structure-types?limit=1000`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getInColorFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/colors?type=INTERIOR&limit=1000`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getExtColorFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/colors?type=EXTERIOR&limit=1000`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    const createCarRequest = (values) => {
        setLoading(true);
        let form = new FormData();
        Object.keys(values).map(item => {
            if (values[item]) {
                form.append(item, values[item]);
            }
        });
        if (images.length > 0) {
            images.map((item, index) => {
                form.append(`images`, item);
            });
        }
        console.log("VALUES:::: ", form);
        createCarRequestApi(form).then(res => {
            // console.log("RES REQ:::: ", res);
            setLoading(false);
            props.navigation.navigate('RequestSuccessModal');
            dispatch(refresh([requestType === 'SELL' ? 'sellReqList' : requestType === 'BUY' ? 'buyReqList' : 'importReqList']));
        }).catch(error => {
            setLoading(false);
            ShowMessage(error, 'fail');
        });
    }

    let renderBrands = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#D4D4D4"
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
        );
    }

    let renderClass = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#D4D4D4"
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
        );
    }

    let renderType = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#D4D4D4"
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
        );
    }

    let renderModel = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} disabled={model.isLoading} onPress={() => {
                    props.navigation.navigate("ListModal", {
                        data: model.data, title: t('chooseModel'), changeProp: true, typeP: modelId, onApply: async (type) => {
                            setModelId(type);
                            await formik.setFieldValue('model', type.id);
                            formik.setFieldTouched('model', true);
                        }
                    });
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('model')}</Text>
                        <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{modelId ? modelId.year : t('chooseModel')}</Text>
                    </View>
                    <View>
                        {model.isLoading ? <ActivityIndicator color={colors.textSecondary} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />}
                    </View>
                </TouchableOpacity>
            </View>
        );
    }

    let renderStrType = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} disabled={strType.isLoading} onPress={() => {
                    props.navigation.navigate("ListModal", {
                        data: strType.data, title: t('chooseStrType'), typeP: strTypeId, onApply: async (type) => {
                            setStrTypeId(type);
                            await formik.setFieldValue('structureType', type.id);
                            formik.setFieldTouched('structureType', true);
                        }
                    });
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('structureType')}</Text>
                        <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{strTypeId ? typeof strTypeId.name === 'object' ? rtl ? strTypeId.name.ar : strTypeId.name.en : strTypeId.name : t('chooseStrType')}</Text>
                    </View>
                    <View>
                        {strType.isLoading ? <ActivityIndicator color={colors.textSecondary} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />}
                    </View>
                </TouchableOpacity>
            </View>
        );
    }

    let renderStatus = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} disabled={brand.isLoading} onPress={() => {
                    props.navigation.navigate("ListModal", {
                        data: [{ id: 'NEW', name: t('new') }, { id: 'USED', name: t('used') }], title: t('chooseState'), typeP: status, onApply: async (type) => {
                            setStatus(type);
                            await formik.setFieldValue('carStatus', type.id);
                            formik.setFieldTouched('carStatus', true);
                        }
                    });
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('status')}</Text>
                        <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{status ? typeof status.name === 'object' ? rtl ? status.name.ar : status.name.en : status.name : t('chooseState')}</Text>
                    </View>
                    <View>
                        {brand.isLoading ? <ActivityIndicator color={colors.textSecondary} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />}
                    </View>
                </TouchableOpacity>
            </View>
        );
    }

    let renderExtColor = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} disabled={extColor.isLoading} onPress={() => {
                    props.navigation.navigate("ListModal", {
                        data: extColor.data, title: t('chooseExtColor'), withSearch: true, typeP: extColorId, onApply: async (type) => {
                            setExtColorId(type);
                            await formik.setFieldValue('exteriorColor', type.id);
                            formik.setFieldTouched('exteriorColor', true);
                        }
                    });
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('extColor')}</Text>
                        <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{extColorId ? typeof extColorId.name === 'object' ? rtl ? extColorId.name.ar : extColorId.name.en : extColorId.name : t('chooseExtColor')}</Text>
                    </View>
                    <View>
                        {extColor.isLoading ? <ActivityIndicator color={colors.textSecondary} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />}
                    </View>
                </TouchableOpacity>
            </View>
        );
    }

    let renderInColor = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} disabled={inColor.isLoading} onPress={() => {
                    props.navigation.navigate("ListModal", {
                        data: inColor.data, title: t('chooseIntColor'), withSearch: true, typeP: inColorId, onApply: async (type) => {
                            setInColorId(type);
                            await formik.setFieldValue('interiorColor', type.id);
                            formik.setFieldTouched('interiorColor', true);
                        }
                    });
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('inColor')}</Text>
                        <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{inColorId ? typeof inColorId.name === 'object' ? rtl ? inColorId.name.ar : inColorId.name.en : inColorId.name : t('chooseIntColor')}</Text>
                    </View>
                    <View>
                        {inColor.isLoading ? <ActivityIndicator color={colors.textSecondary} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />}
                    </View>
                </TouchableOpacity>
            </View>
        );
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
                            setImages([..._images]);
                        }}>
                            <Icon name="close" type="AntDesign" color="white" size={7} />
                        </TouchableOpacity>
                        <Image source={{ uri: item.uri }} style={{ borderRadius: 10, overflow: "hidden" }} resizeMode="stretch" equalSize={12} />
                    </View>
                );
            });
            return (
                <View style={{ flexDirection: 'row', flexWrap: "wrap", paddingHorizontal: scale(20), marginTop: scale(6) }}>
                    {_images}
                </View>
            )
        }
        return;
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
                                <View style={{ flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20) }}>
                                    {renderBrands()}
                                    <View style={{ paddingHorizontal: scale(3) }} />
                                    {renderClass()}
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20) }}>
                                    <View style={{ width: scaledWidth(48) }}>
                                        {formik.touched.brand && formik.errors.brand ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.brand && formik.errors.brand}</Text> : null}
                                    </View>
                                    {formik.touched.class && formik.errors.class ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.class && formik.errors.class}</Text> : null}
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20), marginTop: scale(8) }}>
                                    {renderType()}
                                    <View style={{ paddingHorizontal: scale(3) }} />
                                    {renderModel()}
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20) }}>
                                    <View style={{ width: scaledWidth(48) }}>
                                        {formik.touched.carType && formik.errors.carType ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.carType && formik.errors.carType}</Text> : null}
                                    </View>
                                    {formik.touched.model && formik.errors.model ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.model && formik.errors.model}</Text> : null}
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20), marginTop: scale(8) }}>
                                    {renderStrType()}
                                    <View style={{ paddingHorizontal: scale(3) }} />
                                    {renderStatus()}
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20) }}>
                                    <View style={{ width: scaledWidth(48) }}>
                                        {formik.touched.structureType && formik.errors.structureType ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.structureType && formik.errors.structureType}</Text> : null}
                                    </View>
                                    {formik.touched.carStatus && formik.errors.carStatus ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.carStatus && formik.errors.carStatus}</Text> : null}
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20), marginTop: scale(8) }}>
                                    {renderExtColor()}
                                    <View style={{ paddingHorizontal: scale(3) }} />
                                    {renderInColor()}
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20) }}>
                                    <View style={{ width: scaledWidth(48) }}>
                                        {formik.touched.exteriorColor && formik.errors.exteriorColor ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.exteriorColor && formik.errors.exteriorColor}</Text> : null}
                                    </View>
                                    {formik.touched.interiorColor && formik.errors.interiorColor ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{formik.touched.interiorColor && formik.errors.interiorColor}</Text> : null}
                                </View>

                                <View style={{
                                    alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                    backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(12), marginHorizontal: scale(20)
                                }}>
                                    <Text color="#141513" size={7} style={{ lineHeight: lineScale(8.5), paddingTop: scale(8), paddingBottom: 0, paddingHorizontal: scale(4) }}>{requestType === 'SELL' ? t('requiredAmount') : t('upperLimit')}</Text>
                                    <Input {...formik} name="price" containerStyle={{ alignSelf: 'stretch', flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                        onChangeText={formik.handleChange('price')} onBlur={formik.handleBlur('price')} placeholder={t('writePrice')} cursorColor="black" style={{ color: "black" }} keyboardType="number-pad" value={formik.values.price} />
                                </View>
                                {formik.touched.price && formik.errors.price ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(24) }}>{formik.touched.price && formik.errors.price}</Text> : null}

                                <View style={{
                                    alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                    backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(12), marginHorizontal: scale(20), height: scaledHeight(20),
                                }}>
                                    <View style={{ flex: 1 }}>
                                        <Input {...formik} name="description" containerStyle={{ alignSelf: 'stretch', marginTop: scale(5) }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                            onChangeText={formik.handleChange('description')} blur={formik.handleBlur('description')} placeholder={t('writeDetailsHere')} multiline cursorColor="black"
                                            style={{ color: "black", textAlignVertical: "top", height: scaledHeight(10), paddingTop: 0 }} />
                                    </View>
                                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: "center", alignSelf: "stretch", justifyContent: "flex-end" }} activeOpacity={0.8} onPress={() => {
                                        setImagePickerVisible(true);
                                    }}>
                                        <Text color={colors.textSecondary} size={6.5} style={{ marginHorizontal: scale(2), lineHeight: lineScale(8.5) }} line>{requestType === 'SELL' ? t('attachPhotosSell') : t('attachPhotos')}</Text>
                                        <Image source={Images.uploadGif} equalSize={14} />
                                    </TouchableOpacity>
                                </View>
                                {formik.touched.description && formik.errors.description ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(24) }}>{formik.touched.description && formik.errors.description}</Text> : null}

                                {renderImages()}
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
            <ImagePicker visible={imagePickerVisible} dismiss={() => {
                setImagePickerVisible(false);
            }} onDone={(res) => {
                console.log("RES::::: ", res);
                let _images = [...images];
                _images.push(res);
                setImages([..._images]);
                setImagePickerVisible(false);
            }} />
        </KeyboardAvoidingView>
    );
}

export default VehicleRequestModal;
