import React, { Component, useEffect, useState } from 'react';
import { Text, Button, Image, Icon, RadioButton, Input } from '../../../Components';
import { connect, useSelector } from 'react-redux';
import { Platform, View, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, TouchableWithoutFeedback, KeyboardAvoidingView } from 'react-native';
import { useQuery, useQueryClient } from 'react-query';
import axios from 'axios';
import { API_ENDPOINT } from '../../../configs';
import colors from '../../../Utils/colors';
import { lineScale, responsiveFontSize, scale, scaledHeight } from '../../../Utils/responsiveUtils';
import { useTranslation } from 'react-i18next';
import defaultStyles from '../../../Utils/defaultStyles';
import FilterRowItem from '../../Search/FilterRowItem';
import FilterInput from '../../Search/FilterInput';
import moment from 'moment';
import Images from '../../../Assets/Images';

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
    const [brandOpen, setBrandOpen] = useState(false);
    const [classOpen, setClassOpen] = useState(false);
    const [typeOpen, setTypeOpen] = useState(false);
    const [modelOpen, setModelOpen] = useState(false);
    const [strTypeOpen, setStrTypeOpen] = useState(false);
    const [statusOpen, setStatusOpen] = useState(false);
    const [inColorOpen, setInColorOpen] = useState(false);
    const [extColorOpen, setExtColorOpen] = useState(false);
    const [price, setPrice] = useState();
    const [notes, setNotes] = useState();

    const brand = useQuery(['getBrand'], getBrandFn);
    const carType = useQuery(['getType', classId], () => getCarTypeFn(classId));
    const carClass = useQuery(['getClass', brandId], () => getClassFn(brandId));
    const model = useQuery('getModel', getModelFn);
    const strType = useQuery('getStrType', getStrTypeFn);
    const inColor = useQuery(['getInColor'], getInColorFn);
    const extColor = useQuery(['getExtColor'], getExtColorFn);

    async function getBrandFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT}/brand?all=true&removeLanguage=true`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getCarTypeFn(classId) {
        try {
            let response = await axios.get(`${API_ENDPOINT}/carType?all=true&removeLanguage=true${classId ? `&classId=${classId.id}` : ''}`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getClassFn(brandId) {
        try {
            let response = await axios.get(`${API_ENDPOINT}/class?all=true&removeLanguage=true${brandId ? `&brand=${brandId.id}` : ''}`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getModelFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT}/model?all=true&removeLanguage=true`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getStrTypeFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT}/structureType?all=true&removeLanguage=true`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getInColorFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT}/color?type=INTERIOR&all=true&removeLanguage=true`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getExtColorFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT}/color?type=EXTERIOR&all=true&removeLanguage=true`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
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
                        data: brand.data, title: t('chooseBrand'), withSearch: true, typeP: brandId, onApply: (type) => {
                            setBrandId(type);
                            setClassId();
                            if (type === null) {
                                queryClient.invalidateQueries('getType');
                            }
                            setType();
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
                        data: carClass.data, title: t('chooseClass'), withSearch: true, typeP: classId, onApply: (type) => {
                            setClassId(type);
                            setType();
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
                        data: carType.data, title: t('chooseType'), typeP: type, onApply: (type) => {
                            setType(type);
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
                        data: model.data, title: t('chooseModel'), typeP: modelId, onApply: (type) => {
                            setModelId(type);
                        }
                    });
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('model')}</Text>
                        <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{modelId ? typeof modelId.name === 'object' ? rtl ? modelId.name.ar : modelId.name.en : modelId.name : t('chooseModel')}</Text>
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
                        data: strType.data, title: t('chooseStrType'), typeP: strTypeId, onApply: (type) => {
                            setStrTypeId(type);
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
                        data: [{ id: 'NEW', name: t('new') }, { id: 'USED', name: t('used') }], title: t('chooseState'), typeP: status, onApply: (type) => {
                            setStatus(type);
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
                        data: extColor.data, title: t('chooseExtColor'), withSearch: true, typeP: extColorId, onApply: (type) => {
                            setExtColorId(type);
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
                        data: inColor.data, title: t('chooseIntColor'), withSearch: true, typeP: inColorId, onApply: (type) => {
                            setInColorId(type);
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
                                <View style={{ flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20), marginTop: scale(8) }}>
                                    {renderType()}
                                    <View style={{ paddingHorizontal: scale(3) }} />
                                    {renderModel()}
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20), marginTop: scale(8) }}>
                                    {renderStrType()}
                                    <View style={{ paddingHorizontal: scale(3) }} />
                                    {renderStatus()}
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20), marginTop: scale(8) }}>
                                    {renderExtColor()}
                                    <View style={{ paddingHorizontal: scale(3) }} />
                                    {renderInColor()}
                                </View>

                                <View style={{
                                    alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                    backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(12), marginHorizontal: scale(20)
                                }}>
                                    <Text color="#141513" size={7} style={{ lineHeight: lineScale(8.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{requestType === 'SELL' ? t('requiredAmount') : t('upperLimit')}</Text>
                                    <Input name="name" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4), flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                        onChangeText={(text) => { setPrice(text) }} placeholder={t('writePrice')} cursorColor="black" style={{ color: "black" }} keyboardType="number-pad" />
                                </View>

                                <View style={{
                                    alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                    backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(12), marginHorizontal: scale(20), height: scaledHeight(20),
                                }}>
                                    <View style={{ flex: 1 }}>
                                        <Input name="notes" containerStyle={{ alignSelf: 'stretch', marginTop: scale(5) }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                            onChangeText={(text) => {
                                                setNotes(text);
                                            }} placeholder={t('writeDetailsHere')} multiline cursorColor="black"
                                            style={{ color: "black", textAlignVertical: "top", height: scaledHeight(10), paddingTop: 0 }} />
                                    </View>
                                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: "center", alignSelf: "stretch", justifyContent: "flex-end" }} activeOpacity={0.8} onPress={() => {

                                    }}>
                                        <Text color={colors.textSecondary} size={6.5} style={{ marginHorizontal: scale(2), lineHeight: lineScale(8.5) }} line>{requestType === 'SELL' ? t('attachPhotosSell') : t('attachPhotos')}</Text>
                                        <Image source={Images.uploadGif} equalSize={14} />
                                    </TouchableOpacity>
                                </View>
                            </ScrollView>
                        </View>

                        <View style={{
                            alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                            shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                            shadowColor: '#000000',
                            shadowRadius: 10,
                            shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                        }}>
                            <Button title={t('send')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                                style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }} onPress={() => {
                                    // props.route.params.onApply(type, brandId, classId, strTypeId, status, extColorId, inColorId, cityId && cityId.id === -1 ? null : cityId, rangeFrom, rangeTo, modelId);
                                    props.navigation.pop();
                                }} />
                        </View>
                    </View>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

export default VehicleRequestModal;
