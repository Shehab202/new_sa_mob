import React, { Component, useEffect, useState } from 'react';
import { Text, Button, Image, Icon, RadioButton } from '../../Components';
import { connect, useSelector } from 'react-redux';
import { Platform, View, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, TouchableWithoutFeedback, KeyboardAvoidingView, Keyboard } from 'react-native';
import { useQuery, useQueryClient } from 'react-query';
import axios from 'axios';
import { API_ENDPOINT, API_ENDPOINT1 } from '../../configs';
import DatePicker from 'react-native-date-picker';
import colors from '../../Utils/colors';
import { lineScale, scale, scaledHeight } from '../../Utils/responsiveUtils';
import { useTranslation } from 'react-i18next';
import defaultStyles from '../../Utils/defaultStyles';
import FilterRowItem from './FilterRowItem';
import FilterInput from './FilterInput';
import moment from 'moment';
import { parseNum } from '../../Utils/HelperFunctions';

const FilterModal = (props) => {
    const { i18n, t } = useTranslation();
    const queryClient = useQueryClient();
    const { rtl, token, company } = useSelector((state) => ({
        rtl: state.lang.rtl,
        token: state.auth.token,
        company: state.auth.company,
    }));
    const { filterParams, onApply } = props.route.params ?? {};

    const [rangeFrom, setRangeFrom] = useState(filterParams?.rangeFrom ?? null);
    const [rangeTo, setRangeTo] = useState(filterParams?.rangeTo ?? null);

    const getPriceFromArray = (rangeTo) => {
        let from = [];
        from = !rangeTo ? [...company.priceFilters] : company.priceFilters.filter(x => rangeTo && rangeTo > x);
        return from;
    }

    const getPriceToArray = (rangeFrom) => {
        let to = [];
        to = !rangeFrom ? [...company.priceFilters] : company.priceFilters.filter(x => rangeFrom && rangeFrom < x);
        if (company.priceFilters.length !== 0) {
            to.push(999999999);
        }
        return to;
    }

    const [type, setType] = useState(filterParams?.type ?? { id: -1, name: t('all') });
    const [classId, setClassId] = useState(filterParams?.classId ?? { id: -1, name: t('all') });
    const [classText, setClassText] = useState('');
    const [brandId, setBrandId] = useState(filterParams?.brandId ?? { id: -1, name: t('all') });
    const [brandText, setBrandText] = useState('');
    const [modelFrom, setModelFrom] = useState(filterParams?.modelFrom ?? null);
    const [modelTo, setModelTo] = useState(filterParams?.modelTo ?? null);
    const [strTypeId, setStrTypeId] = useState(filterParams?.strTypeId ?? { id: -1, name: t('all') });
    const [status, setStatus] = useState(filterParams?.status ?? { id: -1, name: t('all') });
    const [inColorId, setInColorId] = useState(filterParams?.inColorId ?? { id: -1, name: t('all') });
    const [inColorText, setInColorText] = useState('');
    const [extColorId, setExtColorId] = useState(filterParams?.extColorId ?? { id: -1, name: t('all') });
    const [extColorText, setExtColorText] = useState('');
    const [cityId, setCityId] = useState(filterParams?.cityId ?? { id: -1, name: t('all') });
    const [carTagsId, setCarTagsId] = useState(filterParams?.carTagId ?? { id: -1, name: t('all') });
    const [supplierId, setSupplierId] = useState(filterParams?.supplierId ?? { id: -1, name: t('all') })
    const [rangeFromData, setRangeFromData] = useState(getPriceFromArray(rangeTo));
    const [rangeToData, setRangeToData] = useState(getPriceToArray(rangeFrom));
    const [brandOpen, setBrandOpen] = useState(false);
    const [classOpen, setClassOpen] = useState(false);
    const [typeOpen, setTypeOpen] = useState(false);
    const [modelOpen, setModelOpen] = useState(false);
    const [strTypeOpen, setStrTypeOpen] = useState(false);
    const [statusOpen, setStatusOpen] = useState(false);
    const [inColorOpen, setInColorOpen] = useState(false);
    const [extColorOpen, setExtColorOpen] = useState(false);
    const [cityOpen, setCityOpen] = useState(false);
    const [carTagsOpen, setCarTagsOpen] = useState(false);
    const [supplierOpen, setSupplierOpen] = useState(false);
    const [keybaordShow, setKeybaordShow] = useState(false);

    const brand = useQuery(['getBrand', brandText], () => getBrandFn(brandText));
    const carType = useQuery(['getType', classId], () => getCarTypeFn(classId));
    const carClass = useQuery(['getClass', brandId, classText], () => getClassFn(brandId, classText));
    const model = useQuery('getModel', getModelFn);
    const strType = useQuery('getStrType', getStrTypeFn);
    const inColor = useQuery(['getInColor', inColorText], () => getInColorFn(inColorText));
    const extColor = useQuery(['getExtColor', extColorText], () => getExtColorFn(extColorText));
    const city = useQuery('getCities', getCitiesFn);
    const carTags = useQuery('getCarTags', getCarTagsFn);
    const suppliers = useQuery('getSuppliers', getSuppliersFn);

    useEffect(() => {
        let subShow = null;
        let subHide = null;
        subShow = Keyboard.addListener('keyboardDidShow', (e) => {
            setKeybaordShow(true);
        });
        subHide = Keyboard.addListener('keyboardDidHide', (e) => {
            setKeybaordShow(false);
        });
        return () => {
            subShow.remove();
            subHide.remove();
        }
    }, []);

    const headers = { headers: { "Accept-Language": rtl ? "ar" : "en" } };

    async function getBrandFn(brandText) {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/brands?limit=1000${brandText ? `&search=${brandText}` : ""}`, headers);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getCarTypeFn(classId) {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/car-types?limit=1000${classId ? `&class=${classId.id}` : ''}`, headers);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getClassFn(brandId, classText) {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/classes?limit=1000${brandId ? `&brand=${brandId.id}` : ''}${classText ? `&search=${classText}` : ""}`, headers);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getModelFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/models?limit=1000`, headers);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getStrTypeFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/structure-types?limit=1000`, headers);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getInColorFn(inColorText) {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/colors?type=INTERIOR&limit=1000${inColorText ? `&search=${inColorText}` : ""}`, headers);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getExtColorFn(extColorText) {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/colors?type=EXTERIOR&limit=1000${extColorText ? `&search=${extColorText}` : ""}`, headers);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getCitiesFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/car-locations?type=COUNTRY&limit=1000`, headers);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getCarTagsFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/car-tags?limit=1000`, headers);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getSuppliersFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT1}/suppliers?limit=1000`, headers);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    const getDataBounds = () => {
        let _data = [...model.data];
        return _data.filter((x) => { return parseInt(x.year) >= parseInt(modelFrom?.year || 0) && parseInt(x.year) <= parseInt(modelTo?.year || 3000) });
    }

    let renderBrands = () => {
        return (
            <View style={{
                marginHorizontal: scale(24), backgroundColor: brandOpen ? "#ECECEC" : "white", overflow: "hidden",
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: brandOpen ? 0 : 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(10)
                }} activeOpacity={0.8} onPress={() => {
                    setBrandOpen(!brandOpen);
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('brand')}</Text>
                        {brandId && brandId.id !== -1 && !brandOpen ? <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }}>{brandId.name}</Text> : null}
                    </View>
                    <View>
                        {brandOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color={"black"} size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={12} />}
                    </View>
                </TouchableOpacity>
                {!brandOpen ? null : <FlatList showsVerticalScrollIndicator={false} style={{ maxHeight: scaledHeight(25), backgroundColor: "#F4F5F7", borderTopColor: "#DFDFDF", borderTopWidth: 1 }}
                    contentContainerStyle={{ paddingHorizontal: scale(10), paddingTop: scale(6), paddingBottom: scale(10) }} keyExtractor={item => item.id}
                    ListHeaderComponent={<View style={{ alignSelf: 'stretch' }} removeClippedSubviews={false}>
                        <FilterInput onChange={(text) => setBrandText(text)} value={brandText} />
                        <FilterRowItem data={{ id: -1, name: t('all') }} index={-1} checked={brandId} onCheck={(val) => {
                            setBrandId(val);
                            setClassId({ id: -1, name: t('all') });
                            if (type === null || type.id === -1) {
                                queryClient.invalidateQueries('getType');
                            }
                            setType({ id: -1, name: t('all') });
                        }} />
                    </View>}
                    nestedScrollEnabled={true}
                    renderItem={({ item, index }) => (
                        <FilterRowItem data={item} index={index} checked={brandId} onCheck={(val) => {
                            console.log("VALLL::: ", val);
                            setBrandId(val);
                            setClassId({ id: -1, name: t('all') });
                            if (type === null || type.id === -1) {
                                queryClient.invalidateQueries('getType');
                            }
                            setType({ id: -1, name: t('all') });
                        }} />
                    )} data={brand.data}
                    ListEmptyComponent={brand.isFetching ? <View style={{ alignSelf: 'stretch', alignItems: "center", justifyContent: "center", paddingVertical: scale(10) }}><ActivityIndicator color={"black"} /></View>
                        : brand.error ? <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "center" }}><Text color={"#636270"} size={6}>{t('ui-error')}</Text></View> : null} />}
            </View>
        );
    }

    let renderClass = () => {
        if (!brandId || brandId.id === -1) {
            return null;
        }
        return (
            <View style={{
                marginHorizontal: scale(24), backgroundColor: classOpen ? "#ECECEC" : "white", overflow: "hidden",
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(8), borderWidth: classOpen ? 0 : 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(10)
                }} activeOpacity={0.8} onPress={() => {
                    setClassOpen(!classOpen);
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('class')}</Text>
                        {classId && classId.id !== -1 && !classOpen ? <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }}>{classId.name}</Text> : null}
                    </View>
                    <View>
                        {classOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color={"black"} size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={12} />}
                    </View>
                </TouchableOpacity>
                {!classOpen ? null : <FlatList showsVerticalScrollIndicator={false} style={{ maxHeight: scaledHeight(25), backgroundColor: "#F4F5F7", borderTopColor: "#DFDFDF", borderTopWidth: 1 }}
                    contentContainerStyle={{ paddingHorizontal: scale(10), paddingTop: scale(6), paddingBottom: scale(10) }} keyExtractor={item => item.id}
                    ListHeaderComponent={<View style={{ alignSelf: 'stretch' }} removeClippedSubviews={false}>
                        <FilterInput onChange={(text) => setClassText(text)} value={classText} />
                        <FilterRowItem data={{ id: -1, name: t('all') }} index={-1} checked={classId} onCheck={(val) => {
                            setClassId(val);
                            setType({ id: -1, name: t('all') });
                        }} />
                    </View>}
                    nestedScrollEnabled={true}
                    renderItem={({ item, index }) => (
                        <FilterRowItem data={item} index={index} checked={classId} onCheck={(val) => {
                            setClassId(val);
                            setType({ id: -1, name: t('all') });
                        }} />
                    )} data={carClass.data}
                    ListEmptyComponent={carClass.isFetching ? <View style={{ alignSelf: 'stretch', alignItems: "center", justifyContent: "center", paddingVertical: scale(10) }}><ActivityIndicator color={"black"} /></View>
                        : carClass.error ? <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "center" }}><Text color={"#636270"} size={6}>{t('ui-error')}</Text></View> : null} />}
            </View>
        );
    }

    let renderType = () => {
        if (!classId || classId.id === -1) {
            return null;
        }
        return (
            <View style={{
                marginHorizontal: scale(24), backgroundColor: typeOpen ? "#ECECEC" : "white", overflow: "hidden",
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(8), borderWidth: typeOpen ? 0 : 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(10)
                }} activeOpacity={0.8} onPress={() => {
                    setTypeOpen(!typeOpen);
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('carType')}</Text>
                        {type && type.id !== -1 && !typeOpen ? <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }}>{type.name}</Text> : null}
                    </View>
                    <View>
                        {typeOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color={"black"} size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={12} />}
                    </View>
                </TouchableOpacity>
                {!typeOpen ? null : <FlatList showsVerticalScrollIndicator={false} style={{ maxHeight: scaledHeight(25), backgroundColor: "#F4F5F7", borderTopColor: "#DFDFDF", borderTopWidth: 1 }}
                    contentContainerStyle={{ paddingHorizontal: scale(10), paddingTop: scale(6), paddingBottom: scale(10) }} keyExtractor={item => item.id}
                    ListHeaderComponent={<View style={{ alignSelf: 'stretch' }} removeClippedSubviews={false}>
                        <FilterRowItem data={{ id: -1, name: t('all') }} index={-1} checked={type} onCheck={(val) => {
                            setType(val);
                        }} />
                    </View>}
                    nestedScrollEnabled={true}
                    renderItem={({ item, index }) => (
                        <FilterRowItem data={item} index={index} checked={type} onCheck={(val) => {
                            setType(val);
                        }} />
                    )} data={carType.data}
                    ListEmptyComponent={carType.isFetching ? <View style={{ alignSelf: 'stretch', alignItems: "center", justifyContent: "center", paddingVertical: scale(10) }}><ActivityIndicator color={"black"} /></View>
                        : carType.error ? <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "center" }}><Text color={"#636270"} size={6}>{t('ui-error')}</Text></View> : null} />}
            </View>
        );
    }

    let renderModel = () => {
        return (
            <View style={{
                marginHorizontal: scale(24), backgroundColor: modelOpen ? "#ECECEC" : "white", overflow: "hidden",
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(8), borderWidth: modelOpen ? 0 : 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(10)
                }} activeOpacity={0.8} onPress={() => {
                    setModelOpen(!modelOpen);
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('model')}</Text>
                        {(modelFrom || modelTo) && !modelOpen ? <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }}>
                            {modelFrom && modelTo ? `${modelFrom.year} - ${modelTo.year}` : modelFrom ? `${modelFrom.year}` : `${modelTo.year}`}
                        </Text> : null}
                    </View>
                    <View>
                        {modelOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color={"black"} size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={12} />}
                    </View>
                </TouchableOpacity>
                {!modelOpen ? null : model.isFetching ? <View style={{ alignSelf: 'stretch', alignItems: "center", justifyContent: "center", paddingVertical: scale(10) }}><ActivityIndicator color={"black"} /></View> : <View style={{
                    paddingHorizontal: scale(10), paddingTop: scale(8), paddingBottom: scale(10), backgroundColor: "#F4F5F7", borderTopColor: "#DFDFDF", borderTopWidth: 1,
                    flexDirection: 'row', alignItems: "center"
                }}>
                    <TouchableOpacity style={{
                        flex: 1, backgroundColor: "white", borderWidth: 1, borderColor: "#E6E9EA", borderRadius: 15, flexDirection: 'row',
                        paddingHorizontal: scale(10), paddingVertical: scale(6), alignItems: "center"
                    }} activeOpacity={0.8} onPress={() => {
                        props.navigation.navigate("ListModal", {
                            data: getDataBounds(), title: t('chooseModel'), changeProp: true, typeP: modelFrom, onApply: (type) => {
                                setModelFrom(type);
                            }
                        });
                    }}>
                        <View style={{ flex: 1, justifyContent: "center" }}>
                            <Text size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('modelFrom')}</Text>
                            <Text color="#636270" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{modelFrom ? modelFrom.year : t('chooseModel')}</Text>
                        </View>
                        <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={11} />
                        {modelFrom ? <TouchableOpacity activeOpacity={0.8} onPress={() => { setModelFrom() }}>
                            <Icon name="closecircleo" type="AntDesign" color="black" size={9} />
                        </TouchableOpacity> : null}
                    </TouchableOpacity>
                    <View style={{ marginHorizontal: scale(2) }} />
                    <TouchableOpacity style={{
                        flex: 1, backgroundColor: "white", borderWidth: 1, borderColor: "#E6E9EA", borderRadius: 15, flexDirection: 'row',
                        paddingHorizontal: scale(10), paddingVertical: scale(6), alignItems: "center"
                    }} activeOpacity={0.8} onPress={() => {
                        props.navigation.navigate("ListModal", {
                            data: getDataBounds(), title: t('chooseModel'), changeProp: true, typeP: modelTo, onApply: (type) => {
                                setModelTo(type);
                            }
                        });
                    }}>
                        <View style={{ flex: 1, justifyContent: "center" }}>
                            <Text size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('modelTo')}</Text>
                            <Text color="#636270" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{modelTo ? modelTo.year : t('chooseModel')}</Text>
                        </View>
                        <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={11} />
                        {modelTo ? <TouchableOpacity activeOpacity={0.8} onPress={() => { setModelTo() }}>
                            <Icon name="closecircleo" type="AntDesign" color="black" size={9} />
                        </TouchableOpacity> : null}
                    </TouchableOpacity>
                </View>}
            </View>
        );
    }

    let renderStrType = () => {
        return (
            <View style={{
                marginHorizontal: scale(24), backgroundColor: strTypeOpen ? "#ECECEC" : "white", overflow: "hidden",
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(8), borderWidth: strTypeOpen ? 0 : 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(10)
                }} activeOpacity={0.8} onPress={() => {
                    setStrTypeOpen(!strTypeOpen);
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('structureType')}</Text>
                        {strTypeId && strTypeId.id !== -1 && !strTypeOpen ? <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }}>{strTypeId.name}</Text> : null}
                    </View>
                    <View>
                        {strTypeOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color={"black"} size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={12} />}
                    </View>
                </TouchableOpacity>
                {!strTypeOpen ? null : <FlatList showsVerticalScrollIndicator={false} style={{ maxHeight: scaledHeight(25), backgroundColor: "#F4F5F7", borderTopColor: "#DFDFDF", borderTopWidth: 1 }}
                    contentContainerStyle={{ paddingHorizontal: scale(10), paddingTop: scale(6), paddingBottom: scale(10) }} keyExtractor={item => item.id}
                    ListHeaderComponent={<View style={{ alignSelf: 'stretch' }} removeClippedSubviews={false}>
                        <FilterRowItem data={{ id: -1, name: t('all') }} index={-1} checked={strTypeId} onCheck={(val) => {
                            setStrTypeId(val);
                        }} />
                    </View>}
                    nestedScrollEnabled={true}
                    renderItem={({ item, index }) => (
                        <FilterRowItem data={item} index={index} checked={strTypeId} onCheck={(val) => {
                            setStrTypeId(val);
                        }} />
                    )} data={strType.data}
                    ListEmptyComponent={strType.isFetching ? <View style={{ alignSelf: 'stretch', alignItems: "center", justifyContent: "center", paddingVertical: scale(10) }}><ActivityIndicator color={"black"} /></View>
                        : strType.error ? <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "center" }}><Text color={"#636270"} size={6}>{t('ui-error')}</Text></View> : null} />}
            </View>
        );
    }

    let renderStatus = () => {
        return (
            <View style={{
                marginHorizontal: scale(24), backgroundColor: statusOpen ? "#ECECEC" : "white", overflow: "hidden",
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(8), borderWidth: statusOpen ? 0 : 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(10)
                }} activeOpacity={0.8} onPress={() => {
                    setStatusOpen(!statusOpen);
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('carStatus')}</Text>
                        {status && status.id !== -1 && !statusOpen ? <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }}>{status.name}</Text> : null}
                    </View>
                    <View>
                        {statusOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color={"black"} size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={12} />}
                    </View>
                </TouchableOpacity>
                {!statusOpen ? null : <FlatList showsVerticalScrollIndicator={false} style={{ maxHeight: scaledHeight(25), backgroundColor: "#F4F5F7", borderTopColor: "#DFDFDF", borderTopWidth: 1 }}
                    contentContainerStyle={{ paddingHorizontal: scale(10), paddingTop: scale(6), paddingBottom: scale(10) }} keyExtractor={item => item.id}
                    nestedScrollEnabled={true} removeClippedSubviews={false}
                    renderItem={({ item, index }) => (
                        <FilterRowItem data={item} index={index} checked={status} onCheck={(val) => {
                            setStatus(val);
                        }} />
                    )} data={[{ id: -1, name: t('all') }, { id: 'NEW', name: t('new') }, { id: 'USED', name: t('used') }]} />}
            </View>
        );
    }

    let renderExtColor = () => {
        return (
            <View style={{
                marginHorizontal: scale(24), backgroundColor: extColorOpen ? "#ECECEC" : "white", overflow: "hidden",
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(8), borderWidth: extColorOpen ? 0 : 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(10)
                }} activeOpacity={0.8} onPress={() => {
                    setExtColorOpen(!extColorOpen);
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('extColor')}</Text>
                        {extColorId && extColorId.id !== -1 && !extColorOpen ? <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }}>{extColorId.name}</Text> : null}
                    </View>
                    <View>
                        {extColorOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color={"black"} size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={12} />}
                    </View>
                </TouchableOpacity>
                {!extColorOpen ? null : <FlatList showsVerticalScrollIndicator={false} style={{ maxHeight: scaledHeight(25), backgroundColor: "#F4F5F7", borderTopColor: "#DFDFDF", borderTopWidth: 1 }}
                    contentContainerStyle={{ paddingHorizontal: scale(10), paddingTop: scale(6), paddingBottom: scale(10) }} keyExtractor={item => item.id}
                    ListHeaderComponent={<View style={{ alignSelf: 'stretch' }} removeClippedSubviews={false}>
                        <FilterInput onChange={(text) => setExtColorText(text)} value={extColorText} />
                        <FilterRowItem data={{ id: -1, name: t('all') }} index={-1} checked={extColorId} onCheck={(val) => {
                            setExtColorId(val);
                        }} />
                    </View>}
                    nestedScrollEnabled={true}
                    renderItem={({ item, index }) => (
                        <FilterRowItem data={item} index={index} checked={extColorId} onCheck={(val) => {
                            setExtColorId(val);
                        }} />
                    )} data={extColor.data}
                    ListEmptyComponent={extColor.isFetching ? <View style={{ alignSelf: 'stretch', alignItems: "center", justifyContent: "center", paddingVertical: scale(10) }}><ActivityIndicator color={"black"} /></View>
                        : extColor.error ? <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "center" }}><Text color={"#636270"} size={6}>{t('ui-error')}</Text></View> : null} />}
            </View>
        );
    }

    let renderInColor = () => {
        return (
            <View style={{
                marginHorizontal: scale(24), backgroundColor: inColorOpen ? "#ECECEC" : "white", overflow: "hidden",
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(8), borderWidth: inColorOpen ? 0 : 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(10)
                }} activeOpacity={0.8} onPress={() => {
                    setInColorOpen(!inColorOpen);
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('inColor')}</Text>
                        {inColorId && inColorId.id !== -1 && !inColorOpen ? <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }}>{inColorId.name}</Text> : null}
                    </View>
                    <View>
                        {inColorOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color={"black"} size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={12} />}
                    </View>
                </TouchableOpacity>
                {!inColorOpen ? null : <FlatList showsVerticalScrollIndicator={false} style={{ maxHeight: scaledHeight(25), backgroundColor: "#F4F5F7", borderTopColor: "#DFDFDF", borderTopWidth: 1 }}
                    contentContainerStyle={{ paddingHorizontal: scale(10), paddingTop: scale(6), paddingBottom: scale(10) }} keyExtractor={item => item.id}
                    ListHeaderComponent={<View style={{ alignSelf: 'stretch' }} removeClippedSubviews={false}>
                        <FilterInput onChange={(text) => setInColorText(text)} value={inColorText} />
                        <FilterRowItem data={{ id: -1, name: t('all') }} index={-1} checked={inColorId} onCheck={(val) => {
                            setInColorId(val);
                        }} />
                    </View>}
                    nestedScrollEnabled={true}
                    renderItem={({ item, index }) => (
                        <FilterRowItem data={item} index={index} checked={inColorId} onCheck={(val) => {
                            setInColorId(val);
                        }} />
                    )} data={inColor.data}
                    ListEmptyComponent={inColor.isFetching ? <View style={{ alignSelf: 'stretch', alignItems: "center", justifyContent: "center", paddingVertical: scale(10) }}><ActivityIndicator color={"black"} /></View>
                        : inColor.error ? <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "center" }}><Text color={"#636270"} size={6}>{t('ui-error')}</Text></View> : null} />}
            </View>
        );
    }

    let renderCity = () => {
        return (
            <View style={{
                marginHorizontal: scale(24), backgroundColor: cityOpen ? "#ECECEC" : "white", overflow: "hidden",
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(8), borderWidth: cityOpen ? 0 : 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(10)
                }} activeOpacity={0.8} onPress={() => {
                    setCityOpen(!cityOpen);
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('carLocation')}</Text>
                        {cityId && cityId.id !== -1 && !cityOpen ? <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }}>{cityId.name}</Text> : null}
                    </View>
                    <View>
                        {cityOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color={"black"} size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={12} />}
                    </View>
                </TouchableOpacity>
                {!cityOpen ? null : <FlatList showsVerticalScrollIndicator={false} style={{ maxHeight: scaledHeight(25), backgroundColor: "#F4F5F7", borderTopColor: "#DFDFDF", borderTopWidth: 1 }}
                    contentContainerStyle={{ paddingHorizontal: scale(10), paddingTop: scale(6), paddingBottom: scale(10) }} keyExtractor={item => item.id}
                    ListHeaderComponent={<View style={{ alignSelf: 'stretch' }} removeClippedSubviews={false}>
                        <FilterRowItem data={{ id: -1, name: t('all') }} index={-1} checked={cityId} onCheck={(val) => {
                            setCityId(val);
                        }} />
                    </View>}
                    nestedScrollEnabled={true}
                    renderItem={({ item, index }) => (
                        <FilterRowItem data={item} index={index} checked={cityId} onCheck={(val) => {
                            setCityId(val);
                        }} />
                    )} data={city.data}
                    ListEmptyComponent={city.isFetching ? <View style={{ alignSelf: 'stretch', alignItems: "center", justifyContent: "center", paddingVertical: scale(10) }}><ActivityIndicator color={"black"} /></View>
                        : city.error ? <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "center" }}><Text color={"#636270"} size={6}>{t('ui-error')}</Text></View> : null} />}
            </View>
        );
    }

    let renderCarTags = () => {
        return (
            <View style={{
                marginHorizontal: scale(24), backgroundColor: carTagsOpen ? "#ECECEC" : "white", overflow: "hidden",
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(8), borderWidth: carTagsOpen ? 0 : 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(10)
                }} activeOpacity={0.8} onPress={() => {
                    setCarTagsOpen(!carTagsOpen);
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('notSpecialCategory')}</Text>
                        {carTagsId && carTagsId.id !== -1 && !carTagsOpen ? <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }}>{carTagsId.name}</Text> : null}
                    </View>
                    <View>
                        {carTagsOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color={"black"} size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={12} />}
                    </View>
                </TouchableOpacity>
                {!carTagsOpen ? null : <FlatList showsVerticalScrollIndicator={false} style={{ maxHeight: scaledHeight(25), backgroundColor: "#F4F5F7", borderTopColor: "#DFDFDF", borderTopWidth: 1 }}
                    contentContainerStyle={{ paddingHorizontal: scale(10), paddingTop: scale(6), paddingBottom: scale(10) }} keyExtractor={item => item.id}
                    ListHeaderComponent={<View style={{ alignSelf: 'stretch' }} removeClippedSubviews={false}>
                        <FilterRowItem data={{ id: -1, name: t('all') }} index={-1} checked={carTagsId} onCheck={(val) => {
                            setCarTagsId(val);
                        }} />
                    </View>}
                    nestedScrollEnabled={true}
                    renderItem={({ item, index }) => (
                        <FilterRowItem data={item} index={index} checked={carTagsId} onCheck={(val) => {
                            setCarTagsId(val);
                        }} />
                    )} data={carTags.data}
                    ListEmptyComponent={carTags.isFetching ? <View style={{ alignSelf: 'stretch', alignItems: "center", justifyContent: "center", paddingVertical: scale(10) }}><ActivityIndicator color={"black"} /></View>
                        : carTags.error ? <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "center" }}><Text color={"#636270"} size={6}>{t('ui-error')}</Text></View> : null} />}
            </View>
        );
    }

    let renderSuppliers = () => {
        return (
            <View style={{
                marginHorizontal: scale(24), backgroundColor: supplierOpen ? "#ECECEC" : "white", overflow: "hidden",
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(8), borderWidth: supplierOpen ? 0 : 1, borderColor: "#D4D4D4"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(10)
                }} activeOpacity={0.8} onPress={() => {
                    setSupplierOpen(!supplierOpen);
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('suppliers')}</Text>
                        {supplierId && supplierId.id !== -1 && !supplierOpen ? <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }}>{supplierId.name}</Text> : null}
                    </View>
                    <View>
                        {supplierOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color={"black"} size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={12} />}
                    </View>
                </TouchableOpacity>
                {!supplierOpen ? null : <FlatList showsVerticalScrollIndicator={false} style={{ maxHeight: scaledHeight(25), backgroundColor: "#F4F5F7", borderTopColor: "#DFDFDF", borderTopWidth: 1 }}
                    contentContainerStyle={{ paddingHorizontal: scale(10), paddingTop: scale(6), paddingBottom: scale(10) }} keyExtractor={item => item.id}
                    ListHeaderComponent={<View style={{ alignSelf: 'stretch' }} removeClippedSubviews={false}>
                        <FilterRowItem data={{ id: -1, name: t('all') }} index={-1} checked={supplierId} onCheck={(val) => {
                            setSupplierId(val);
                        }} />
                    </View>}
                    nestedScrollEnabled={true}
                    renderItem={({ item, index }) => (
                        <FilterRowItem data={item} index={index} checked={supplierId} onCheck={(val) => {
                            setSupplierId(val);
                        }} />
                    )} data={suppliers.data}
                    ListEmptyComponent={suppliers.isFetching ? <View style={{ alignSelf: 'stretch', alignItems: "center", justifyContent: "center", paddingVertical: scale(10) }}><ActivityIndicator color={"black"} /></View>
                        : suppliers.error ? <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "center" }}><Text color={"#636270"} size={6}>{t('ui-error')}</Text></View> : null} />}
            </View>
        );
    }

    let renderRange = () => {
        return (
            <View style={{
                paddingTop: scale(8), paddingBottom: scale(10), marginHorizontal: scale(24),
                flexDirection: 'row', alignItems: "center"
            }}>
                <TouchableOpacity style={{
                    flex: 1, backgroundColor: "white", borderWidth: 1, borderColor: "#E6E9EA", borderRadius: 15, flexDirection: 'row',
                    paddingHorizontal: scale(10), paddingVertical: scale(6), alignItems: "center"
                }} activeOpacity={0.8} onPress={() => {
                    props.navigation.navigate("ListModal", {
                        data: rangeFromData, title: t('choosePrice'), typeP: rangeFrom, isPrice: true, onApply: (type) => {
                            setRangeFrom(type);
                            setRangeToData(getPriceToArray(type));
                        }
                    });
                }}>
                    <View style={{ flex: 1, justifyContent: "center" }}>
                        <Text size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('priceFrom')}</Text>
                        <Text color="#636270" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{rangeFrom ? <Text color={"#636270"} size={7} currency>{"SAR"}</Text> : null} {rangeFrom ? parseNum.format(rangeFrom) : t('choosePrice')}</Text>
                    </View>
                    <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={11} />
                    {rangeFrom ? <TouchableOpacity activeOpacity={0.8} onPress={() => { setRangeFrom(); setRangeToData(getPriceToArray()); }}>
                        <Icon name="closecircleo" type="AntDesign" color="black" size={9} />
                    </TouchableOpacity> : null}
                </TouchableOpacity>
                <View style={{ marginHorizontal: scale(3) }} />
                <TouchableOpacity style={{
                    flex: 1, backgroundColor: "white", borderWidth: 1, borderColor: "#E6E9EA", borderRadius: 15, flexDirection: 'row',
                    paddingHorizontal: scale(10), paddingVertical: scale(6), alignItems: "center"
                }} activeOpacity={0.8} onPress={() => {
                    props.navigation.navigate("ListModal", {
                        data: rangeToData, title: t('choosePrice'), typeP: rangeTo, isPrice: true, onApply: (type) => {
                            setRangeTo(type);
                            setRangeFromData(getPriceFromArray(type));
                        }
                    });
                }}>
                    <View style={{ flex: 1, justifyContent: "center" }}>
                        <Text size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('priceTo')}</Text>
                        <Text color="#636270" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{rangeTo && rangeTo !== 999999999 ? <Text color={"#636270"} size={7} currency>{"SAR"} </Text> : null}{rangeTo ? rangeTo === 999999999 ? `${t('moreThan')} ${parseNum.format(company.priceFilters[company.priceFilters.length - 1])}` : parseNum.format(rangeTo) : t('choosePrice')}</Text>
                    </View>
                    <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={11} />
                    {rangeTo ? <TouchableOpacity activeOpacity={0.8} onPress={() => { setRangeTo(); setRangeFromData(getPriceFromArray()); }}>
                        <Icon name="closecircleo" type="AntDesign" color="black" size={9} />
                    </TouchableOpacity> : null}
                </TouchableOpacity>
            </View>
        );
    }

    const buildFilterParams = () => {
        let _filter = {};
        let _filterData = {};
        if (brandId && brandId.id !== -1) {
            _filter.brands = brandId.id;
        }
        if (classId && classId.id !== -1) {
            _filter.classes = classId.id;
        }
        if (type && type.id !== -1) {
            _filter.carTypes = type.id;
        }
        if (modelFrom) {
            _filter.modelFrom = modelFrom.year;
        }
        if (modelTo) {
            _filter.modelTo = modelTo.year;
        }
        if (strTypeId && strTypeId.id !== -1) {
            _filter.structureTypes = strTypeId.id;
        }
        if (cityId && cityId.id !== -1) {
            _filter.locations = cityId.id;
        }
        if (carTagsId && carTagsId.id !== -1) {
            _filter.tags = carTagsId.id;
        }
        if (supplierId && supplierId.id !== -1) {
            _filter.suppliers = supplierId.id;
        }
        if (inColorId && inColorId.id !== -1) {
            _filter.interiorColors = inColorId.id;
        }
        if (extColorId && extColorId.id !== -1) {
            _filter.exteriorColors = extColorId.id;
        }
        if (status && status.id !== -1) {
            _filter.carStatus = status.id;
        }
        if (rangeFrom) {
            _filter.priceFrom = rangeFrom;
        }
        if (rangeTo) {
            _filter.priceTo = rangeTo;
        }
        _filterData.brandId = brandId;
        _filterData.classId = classId;
        _filterData.type = type;
        _filterData.modelFrom = modelFrom;
        _filterData.modelTo = modelTo;
        _filterData.strTypeId = strTypeId;
        _filterData.cityId = cityId;
        _filterData.carTagId = carTagsId;
        _filterData.supplierId = supplierId;
        _filterData.inColorId = inColorId;
        _filterData.extColorId = extColorId;
        _filterData.status = status;
        _filterData.rangeFrom = rangeFrom;
        _filterData.rangeTo = rangeTo;
        console.log("FILTER PARAMS::::: ", _filter);
        if (onApply) {
            onApply(_filter, _filterData);
        }
        props.navigation.pop();
    }

    return (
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
                        <Text bold size={8} style={{ textAlign: 'center', alignSelf: "center", lineHeight: lineScale(10), paddingBottom: scale(6) }}>{t('advancedSearch')}</Text>
                        <KeyboardAvoidingView style={{ alignSelf: "stretch" }} behavior={Platform.OS === 'ios' ? "padding" : "height"}>
                            <ScrollView showsVerticalScrollIndicator={false} style={{ alignSelf: "stretch", maxHeight: Platform.OS === 'ios' ? scaledHeight(65) : scaledHeight(75) }}
                                contentContainerStyle={{ marginTop: scale(6), paddingBottom: scale(12) }} removeClippedSubviews={false}>
                                {renderBrands()}
                                {renderClass()}
                                {renderType()}
                                {renderModel()}
                                {renderStrType()}
                                {renderCity()}
                                {renderCarTags()}
                                {renderSuppliers()}
                                {renderInColor()}
                                {renderExtColor()}
                                {renderStatus()}
                                {renderRange()}
                            </ScrollView>
                        </KeyboardAvoidingView>
                    </View>

                    {keybaordShow ? null : <View style={{
                        alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                        shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                        shadowColor: '#000000',
                        shadowRadius: 10,
                        shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                    }}>
                        <Button title={t('Confirm')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                            style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }} onPress={() => {
                                buildFilterParams();
                            }} />
                    </View>}
                </View>
            </View>
        </View>
    );
}

export default FilterModal;
