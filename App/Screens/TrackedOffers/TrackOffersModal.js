import React, { Component, useEffect, useState } from 'react';
import { Text, Button, Image, Icon, RadioButton, Input } from '../../Components';
import { connect, useSelector } from 'react-redux';
import { Platform, View, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, TouchableWithoutFeedback, KeyboardAvoidingView } from 'react-native';
import { useQuery, useQueryClient } from 'react-query';
import axios from 'axios';
import { API_ENDPOINT } from '../../configs';
import colors from '../../Utils/colors';
import { lineScale, scale, scaledHeight } from '../../Utils/responsiveUtils';
import { useTranslation } from 'react-i18next';
import defaultStyles from '../../Utils/defaultStyles';
import FilterRowItem from '../Search/FilterRowItem';
import FilterInput from '../Search/FilterInput';
import moment from 'moment';
import Images from '../../Assets/Images';

const TrackOffersModal = (props) => {
    const { i18n, t } = useTranslation();
    const queryClient = useQueryClient();
    const { rtl, token } = useSelector((state) => ({
        rtl: state.lang.rtl,
        token: state.auth.token
    }));
    const { requestType } = props.route.params || {};
    const [type, setType] = useState();
    const [classId, setClassId] = useState();
    const [brandId, setBrandId] = useState();
    const [modelId, setModelId] = useState();
    const [strTypeId, setStrTypeId] = useState();
    const [status, setStatus] = useState();
    const [inColorId, setInColorId] = useState();
    const [extColorId, setExtColorId] = useState();
    const [cityId, setCityId] = useState();
    const [rangeFromData, setRangeFromData] = useState([]);
    const [rangeToData, setRangeToData] = useState([]);
    const [rangeFrom, setRangeFrom] = useState();
    const [rangeTo, setRangeTo] = useState();

    const brand = useQuery(['getBrand'], getBrandFn);
    const carType = useQuery(['getType', classId], () => getCarTypeFn(classId));
    const carClass = useQuery(['getClass', brandId], () => getClassFn(brandId));
    const model = useQuery('getModel', getModelFn);
    const strType = useQuery('getStrType', getStrTypeFn);
    const inColor = useQuery(['getInColor'], getInColorFn);
    const extColor = useQuery(['getExtColor'], getExtColorFn);
    const city = useQuery('getCities', getCitiesFn);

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

    async function getCitiesFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT}/city?type=CAR&all=true`);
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
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#E6E9EA"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} onPress={() => {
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
                        <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />
                    </View>
                </TouchableOpacity>
            </View>
        );
    }

    let renderClass = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#E6E9EA"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} onPress={() => {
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
                        <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />
                    </View>
                </TouchableOpacity>
            </View>
        );
    }

    let renderType = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#E6E9EA"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} onPress={() => {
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
                        <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />
                    </View>
                </TouchableOpacity>
            </View>
        );
    }

    let renderModel = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#E6E9EA"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} onPress={() => {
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
                        <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />
                    </View>
                </TouchableOpacity>
            </View>
        );
    }

    let renderStrType = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#E6E9EA"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} onPress={() => {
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
                        <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />
                    </View>
                </TouchableOpacity>
            </View>
        );
    }

    let renderStatus = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#E6E9EA"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} onPress={() => {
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
                        <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />
                    </View>
                </TouchableOpacity>
            </View>
        );
    }

    let renderExtColor = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#E6E9EA"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} onPress={() => {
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
                        <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />
                    </View>
                </TouchableOpacity>
            </View>
        );
    }

    let renderInColor = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", flex: 1,
                alignSelf: 'stretch', borderRadius: 15, marginTop: scale(1), borderWidth: 1, borderColor: "#E6E9EA"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} onPress={() => {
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
                        <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />
                    </View>
                </TouchableOpacity>
            </View>
        );
    }

    let renderCity = () => {
        return (
            <View style={{
                backgroundColor: "white", overflow: "hidden", marginHorizontal: scale(20), marginTop: scale(8),
                alignSelf: 'stretch', borderRadius: 15, borderWidth: 1, borderColor: "#E6E9EA"
            }}>
                <TouchableOpacity style={{
                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                }} activeOpacity={0.8} onPress={() => {
                    props.navigation.navigate("ListModal", {
                        data: city.data, title: t('chooseCarLocation'), typeP: cityId, onApply: (type) => {
                            setCityId(type);
                        }
                    });
                }}>
                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('carLocation')}</Text>
                        <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{cityId ? typeof cityId.name === 'object' ? rtl ? cityId.name.ar : cityId.name.en : cityId.name : t('chooseCarLocation')}</Text>
                    </View>
                    <View>
                        <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />
                    </View>
                </TouchableOpacity>
            </View>
        );
    }

    let renderRange = () => {
        return (
            <View style={{
                paddingTop: scale(8), paddingBottom: scale(10), marginHorizontal: scale(20),
                flexDirection: 'row', alignItems: "center"
            }}>
                <TouchableOpacity style={{
                    flex: 1, backgroundColor: "white", borderWidth: 1, borderColor: "#E6E9EA", borderRadius: 15, flexDirection: 'row',
                    paddingHorizontal: scale(10), paddingVertical: scale(6), alignItems: "center"
                }} activeOpacity={0.8} onPress={() => {
                    props.navigation.navigate("ListModal", {
                        data: rangeFromData, title: t('choosePrice'), typeP: rangeFrom, onApply: (type) => {
                            setRangeFrom(type);
                        }
                    });
                }}>
                    <View style={{ flex: 1, justifyContent: "center" }}>
                        <Text size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('priceFrom')}</Text>
                        <Text color="#636270" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{rangeFrom ? rangeFrom.name : t('choosePrice')}</Text>
                    </View>
                    <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={11} />
                </TouchableOpacity>
                <View style={{ marginHorizontal: scale(3) }} />
                <TouchableOpacity style={{
                    flex: 1, backgroundColor: "white", borderWidth: 1, borderColor: "#E6E9EA", borderRadius: 15, flexDirection: 'row',
                    paddingHorizontal: scale(10), paddingVertical: scale(6), alignItems: "center"
                }} activeOpacity={0.8} onPress={() => {
                    props.navigation.navigate("ListModal", {
                        data: rangeToData, title: t('choosePrice'), typeP: rangeTo, onApply: (type) => {
                            setRangeTo(type);
                        }
                    });
                }}>
                    <View style={{ flex: 1, justifyContent: "center" }}>
                        <Text size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('priceTo')}</Text>
                        <Text color="#636270" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{rangeTo ? rangeTo.name : t('choosePrice')}</Text>
                    </View>
                    <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={11} />
                </TouchableOpacity>
            </View>
        );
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
                        <Text bold size={8} style={{ textAlign: 'center', alignSelf: "center", lineHeight: lineScale(10), paddingBottom: scale(6) }}>{t('followOffersRequests')}</Text>
                        <KeyboardAvoidingView style={{ alignSelf: "stretch" }} behavior={Platform.OS === 'ios' ? "padding" : "height"}>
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
                                {renderCity()}
                                {renderRange()}

                            </ScrollView>
                        </KeyboardAvoidingView>
                    </View>

                    <View style={{
                        alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                        shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                        shadowColor: '#000000',
                        shadowRadius: 10,
                        shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                    }}>
                        <Button title={t('follow')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                            style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }} onPress={() => {
                                props.navigation.navigate('TrackOfferSuccessModal');
                            }} />
                    </View>
                </View>
            </View>
        </View>
    );
}

export default TrackOffersModal;
