import React, { Component, useEffect, useState } from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Button, Navigation, Image, Icon, ScrollView, responsiveHeight, List, moderateScale, showError, showSuccess, showInfo } from '../../ui';
import { connect, useDispatch } from 'react-redux';
import { Platform } from 'react-native';
import { useQuery, useQueryClient } from 'react-query';
import axios from 'axios';
import { API_ENDPOINT } from '../../configs';
import Indicator from '../../ui/Indicator';
import CheckBox from '../../components/Checkbox';
import RangeSlider from 'rn-range-slider';
import { refreshList } from '../../actions/list';

const Row = (props) => {
    const { data, checked, onCheck } = props;
    const [active, setActive] = useState(!checked ? false : checked.id === data.id);

    useEffect(() => {
        setActive(!checked ? false : checked.id === data.id);
    }, [checked, data]);

    return (
        <View row stretch touchableOpacity onPress={() => {
            setActive(!active);
            onCheck(checked && (checked.id === data.id) ? null : data);
        }}>
            <CheckBox
                status={active}
                color={active ? "thirdly" : "secondaryText"}
                noMargin
                onPress={() => {
                    setActive(!active);
                    onCheck(checked && (checked.id === data.id) ? null : data);
                }} />
            <Text color={active ? "thirdly" : "secondaryText"} size={6.5} ph={3} mt={-1}>{data.name}</Text>
        </View>
    );
}

const ModalFollowOffer = (props) => {
    const queryClient = useQueryClient();
    const [type, setType] = useState(null);
    const [classId, setClassId] = useState(null);
    const [brandId, setBrandId] = useState(null);
    const [modelId, setModelId] = useState(null);
    const [strTypeId, setStrTypeId] = useState(null);
    const [status, setStatus] = useState(null);
    const [inColorId, setInColorId] = useState(null);
    const [extColorId, setExtColorId] = useState(null);
    const [cityId, setCityId] = useState(null);
    const [range, setRange] = useState({ from: 70000, to: 700000, edited: false });
    const [brandOpen, setBrandOpen] = useState(false);
    const [classOpen, setClassOpen] = useState(false);
    const [typeOpen, setTypeOpen] = useState(false);
    const [modelOpen, setModelOpen] = useState(false);
    const [strTypeOpen, setStrTypeOpen] = useState(false);
    const [statusOpen, setStatusOpen] = useState(false);
    const [inColorOpen, setInColorOpen] = useState(false);
    const [extColorOpen, setExtColorOpen] = useState(false);
    const [cityOpen, setCityOpen] = useState(false);
    const [rangeOpen, setRangeOpen] = useState(false);
    const [scrollEnabled, setScrollEnabled] = useState(true);

    const [loadingB, setLoadingB] = useState(false);

    const dispatch = useDispatch();

    const brand = useQuery(['getBrand'], getBrandFn);
    const carType = useQuery(['getType', classId], () => getCarTypeFn(classId));
    const carClass = useQuery(['getClass', brandId], () => getClassFn(brandId));
    const model = useQuery('getModel', getModelFn);
    const strType = useQuery('getStrType', getStrTypeFn);
    const inColor = useQuery('getInColor', getInColorFn);
    const extColor = useQuery('getExtColor', getExtColorFn);
    const city = useQuery('getCities', getCitiesFn);

    let onSubmit = () => {
        let values = {};
        if (type) {
            values.carType = type.id;
        }
        if (brandId) {
            values.brand = brandId.id;
        }
        if (classId) {
            values.classId = [classId.id];
        }
        if (strTypeId) {
            values.structureType = strTypeId.id;
        }
        if (status) {
            values.carStatus = status.id;
        }
        if (extColorId) {
            values.exteriorColor = extColorId.id;
        }
        if (inColorId) {
            values.interiorColor = inColorId.id;
        }
        if (cityId && cityId.id !== -1) {
            values.city = cityId.id;
        }
        if (range && range.from && range.to && range.edited) {
            values.fromPrice = range.from;
            values.toPrice = range.to;
        }
        if (modelId) {
            values.model = modelId.id;
        }
        if (Object.keys(values).length === 0) {
            showInfo(I18n.t('followDataNeeded'));
            return;
        }
        console.log("VALUES:::: ", { ...values, user: props.user.id });
        setLoadingB(true);
        axios.post(`${API_ENDPOINT}/subscription`, { ...values, user: props.user.id }).then(res => {
            setLoadingB(false);
            showSuccess(I18n.t('doneSentSuccessfully'));
            dispatch(refreshList('subList'));
            setTimeout(() => {
                props.onDone();
            }, 500);
        }).catch(error => {
            console.log("ERROR::: ", error.response);
            setLoadingB(false);
            if (!error.response) {
                showError(I18n.t('ui-networkConnectionError'));
                return;
            }
            else if (Array.isArray(error.response.data.errors)) {
                showError(error.response.data.errors[0].msg);
            } else {
                showError(error.response.data.errors);
            }
        })
    }

    async function getBrandFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT}/brand?all=true`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getCarTypeFn(classId) {
        try {
            let response = await axios.get(`${API_ENDPOINT}/carType?all=true${classId ? `&classId=${classId.id}` : ''}`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getClassFn(brandId) {
        try {
            let response = await axios.get(`${API_ENDPOINT}/class?all=true${brandId ? `&brand=${brandId.id}` : ''}`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getModelFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT}/model?all=true`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getStrTypeFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT}/structureType?all=true`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getInColorFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT}/color?type=INTERIOR&all=true`);
            return response.data.data;
        }
        catch (error) {
            throw new Error(error);
        }
    }

    async function getExtColorFn() {
        try {
            let response = await axios.get(`${API_ENDPOINT}/color?type=EXTERIOR&all=true`);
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
            <View mh={4} backgroundColor={"bg"} mt={3} stretch ph={4} pv={2}>
                <View stretch row spaceBetween touchableOpacity onPress={() => {
                    setBrandOpen(!brandOpen);
                }}>
                    <View flex stretch centerY>
                        <Text bold size={6.5} mt={-1}>{I18n.t('brand')}</Text>
                        {brandId && !brandOpen ? <Text color="secondaryText" size={6.5} mt={-1}>{brandId.name}</Text> : null}
                    </View>
                    <View>
                        {brandOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color="primary" size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color="#6B6B6B" size={12} />}
                    </View>
                </View>
                {!brandOpen ? null : brand.isFetching ? <View stretch center><Indicator /></View> : brand.data ?
                    <List flatlist
                        backgroundColor="transparent"
                        nestedScrollEnabled={true}
                        // noLottie
                        viewStyle={{ maxHeight: responsiveHeight(25) }}
                        noFlex
                        pb={1}
                        pt={2}
                        rowRenderer={(data, index) => (
                            <Row data={data} index={index} checked={brandId} onCheck={(val) => {
                                setBrandId(val);
                                setClassId(null);
                                if (type === null) {
                                    queryClient.invalidateQueries('getType');
                                }
                                setType(null);
                            }} />
                        )} data={brand.data} /> : brand.error ? <View stretch center><Text color="thirdly" size={6}>{I18n.t('ui-error')}</Text></View> : null}
            </View>
        );
    }

    let renderClass = () => {
        if (!brandId) {
            return null;
        }
        return (
            <View mh={4} backgroundColor={"bg"} mt={3} stretch ph={4} pv={2}>
                <View stretch row spaceBetween touchableOpacity onPress={() => {
                    setClassOpen(!classOpen);
                }}>
                    <View flex stretch centerY>
                        <Text bold size={6.5} mt={-1}>{I18n.t('class')}</Text>
                        {classId && !classOpen ? <Text color="secondaryText" size={6.5} mt={-1}>{classId.name}</Text> : null}
                    </View>
                    <View>
                        {classOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color="primary" size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color="#6B6B6B" size={12} />}
                    </View>
                </View>
                {!classOpen ? null : carClass.isFetching ? <View stretch center><Indicator /></View> : carClass.data ?
                    <List flatlist
                        backgroundColor="transparent"
                        nestedScrollEnabled={true}
                        // noLottie
                        viewStyle={{ maxHeight: responsiveHeight(25) }}
                        noFlex
                        pb={1}
                        pt={2}
                        rowRenderer={(data, index) => (
                            <Row data={data} index={index} checked={classId} onCheck={(val) => {
                                setClassId(val);
                                setType(null);
                            }} />
                        )} data={carClass.data} /> : carClass.error ? <View stretch center><Text color="thirdly" size={6}>{I18n.t('ui-error')}</Text></View> : null}
            </View>
        );
    }

    let renderType = () => {
        if (!classId) {
            return null;
        }
        return (
            <View mh={4} backgroundColor={"bg"} mt={3} stretch ph={4} pv={2}>
                <View stretch row spaceBetween touchableOpacity onPress={() => {
                    setTypeOpen(!typeOpen);
                }}>
                    <View flex stretch centerY>
                        <Text bold size={6.5} mt={-1}>{I18n.t('carType')}</Text>
                        {type && !typeOpen ? <Text color="secondaryText" size={6.5} mt={-1}>{type.name}</Text> : null}
                    </View>
                    <View>
                        {typeOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color="primary" size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color="#6B6B6B" size={12} />}
                    </View>
                </View>
                {!typeOpen ? null : carType.isFetching ? <View stretch center><Indicator /></View> : carType.data ?
                    <List flatlist
                        backgroundColor="transparent"
                        nestedScrollEnabled={true}
                        // noLottie
                        viewStyle={{ maxHeight: responsiveHeight(25) }}
                        noFlex
                        pb={1}
                        pt={2}
                        rowRenderer={(data, index) => (
                            <Row data={data} index={index} checked={type} onCheck={(val) => {
                                setType(val);
                            }} />
                        )} data={carType.data} /> : carType.error ? <View stretch center><Text color="thirdly" size={6}>{I18n.t('ui-error')}</Text></View> : null}
            </View>
        );
    }

    let renderModel = () => {
        return (
            <View mh={4} backgroundColor={"bg"} mt={3} stretch ph={4} pv={2}>
                <View stretch row spaceBetween touchableOpacity onPress={() => {
                    setModelOpen(!modelOpen);
                }}>
                    <View flex stretch centerY>
                        <Text bold size={6.5} mt={-1}>{I18n.t('model')}</Text>
                        {modelId && !modelOpen ? <Text color="secondaryText" size={6.5} mt={-1}>{modelId.name}</Text> : null}
                    </View>
                    <View>
                        {modelOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color="primary" size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color="#6B6B6B" size={12} />}
                    </View>
                </View>
                {!modelOpen ? null : model.isFetching ? <View stretch center><Indicator /></View> : model.data ?
                    <List flatlist
                        backgroundColor="transparent"
                        nestedScrollEnabled={true}
                        // noLottie
                        viewStyle={{ maxHeight: responsiveHeight(25) }}
                        noFlex
                        pb={1}
                        pt={2}
                        rowRenderer={(data, index) => (
                            <Row data={data} index={index} checked={modelId} onCheck={(val) => {
                                setModelId(val);
                            }} />
                        )} data={model.data} /> : model.error ? <View stretch center><Text color="thirdly" size={6}>{I18n.t('ui-error')}</Text></View> : null}
            </View>
        );
    }

    let renderStrType = () => {
        return (
            <View mh={4} backgroundColor={"bg"} mt={3} stretch ph={4} pv={2}>
                <View stretch row spaceBetween touchableOpacity onPress={() => {
                    setStrTypeOpen(!strTypeOpen);
                }}>
                    <View flex stretch centerY>
                        <Text bold size={6.5} mt={-1}>{I18n.t('structureType')}</Text>
                        {strTypeId && !strTypeOpen ? <Text color="secondaryText" size={6.5} mt={-1}>{strTypeId.name}</Text> : null}
                    </View>
                    <View>
                        {strTypeOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color="primary" size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color="#6B6B6B" size={12} />}
                    </View>
                </View>
                {!strTypeOpen ? null : strType.isFetching ? <View stretch center><Indicator /></View> : strType.data ?
                    <List flatlist
                        backgroundColor="transparent"
                        nestedScrollEnabled={true}
                        // noLottie
                        viewStyle={{ maxHeight: responsiveHeight(25) }}
                        noFlex
                        pb={1}
                        pt={2}
                        rowRenderer={(data, index) => (
                            <Row data={data} index={index} checked={strTypeId} onCheck={(val) => {
                                setStrTypeId(val);
                            }} />
                        )} data={strType.data} /> : strType.error ? <View stretch center><Text color="thirdly" size={6}>{I18n.t('ui-error')}</Text></View> : null}
            </View>
        );
    }

    let renderStatus = () => {
        return (
            <View mh={4} backgroundColor={"bg"} mt={3} stretch ph={4} pv={2}>
                <View stretch row spaceBetween touchableOpacity onPress={() => {
                    setStatusOpen(!statusOpen);
                }}>
                    <View flex stretch centerY>
                        <Text bold size={6.5} mt={-1}>{I18n.t('status')}</Text>
                        {status && !statusOpen ? <Text color="secondaryText" size={6.5} mt={-1}>{status.id === 'NEW' ? I18n.t('new') : status.id === 'USED' ? I18n.t('used') : I18n.t('unspecified')}</Text> : null}
                    </View>
                    <View>
                        {statusOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color="primary" size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color="#6B6B6B" size={12} />}
                    </View>
                </View>
                {!statusOpen ? null : <List flatlist
                    backgroundColor="transparent"
                    nestedScrollEnabled={true}
                    // noLottie
                    pb={1}
                    pt={2}
                    rowRenderer={(data, index) => (
                        <Row data={data} index={index} checked={status} onCheck={(val) => {
                            setStatus(val);
                        }} />
                    )} data={[{ id: 'NEW', name: I18n.t('new') }, { id: 'USED', name: I18n.t('used') }]} />}
            </View>
        );
    }

    let renderExtColor = () => {
        return (
            <View mh={4} backgroundColor={"bg"} mt={3} stretch ph={4} pv={2}>
                <View stretch row spaceBetween touchableOpacity onPress={() => {
                    setExtColorOpen(!extColorOpen);
                }}>
                    <View flex stretch centerY>
                        <Text bold size={6.5} mt={-1}>{I18n.t('extColor')}</Text>
                        {extColorId && !extColorOpen ? <Text color="secondaryText" size={6.5} mt={-1}>{extColorId.name}</Text> : null}
                    </View>
                    <View>
                        {extColorOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color="primary" size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color="#6B6B6B" size={12} />}
                    </View>
                </View>
                {!extColorOpen ? null : extColor.isFetching ? <View stretch center><Indicator /></View> : extColor.data ?
                    <List flatlist
                        backgroundColor="transparent"
                        nestedScrollEnabled={true}
                        // noLottie
                        viewStyle={{ maxHeight: responsiveHeight(25) }}
                        noFlex
                        pb={1}
                        pt={2}
                        rowRenderer={(data, index) => (
                            <Row data={data} index={index} checked={extColorId} onCheck={(val) => {
                                setExtColorId(val);
                            }} />
                        )} data={extColor.data} /> : extColor.error ? <View stretch center><Text color="thirdly" size={6}>{I18n.t('ui-error')}</Text></View> : null}
            </View>
        );
    }

    let renderInColor = () => {
        return (
            <View mh={4} backgroundColor={"bg"} mt={3} stretch ph={4} pv={2}>
                <View stretch row spaceBetween touchableOpacity onPress={() => {
                    setInColorOpen(!inColorOpen);
                }}>
                    <View flex stretch centerY>
                        <Text bold size={6.5} mt={-1}>{I18n.t('inColor')}</Text>
                        {inColorId && !inColorOpen ? <Text color="secondaryText" size={6.5} mt={-1}>{inColorId.name}</Text> : null}
                    </View>
                    <View>
                        {inColorOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color="primary" size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color="#6B6B6B" size={12} />}
                    </View>
                </View>
                {!inColorOpen ? null : inColor.isFetching ? <View stretch center><Indicator /></View> : inColor.data ?
                    <List flatlist
                        backgroundColor="transparent"
                        nestedScrollEnabled={true}
                        // noLottie
                        noFlex
                        viewStyle={{ maxHeight: responsiveHeight(25) }}
                        pb={1}
                        pt={2}
                        rowRenderer={(data, index) => (
                            <Row data={data} index={index} checked={inColorId} onCheck={(val) => {
                                setInColorId(val);
                            }} />
                        )} data={inColor.data} /> : inColor.error ? <View stretch center><Text color="thirdly" size={6}>{I18n.t('ui-error')}</Text></View> : null}
            </View>
        );
    }

    let renderCity = () => {
        return (
            <View mh={4} backgroundColor={"bg"} mt={3} stretch ph={4} pv={2}>
                <View stretch row spaceBetween touchableOpacity onPress={() => {
                    setCityOpen(!cityOpen);
                }}>
                    <View flex stretch centerY>
                        <Text bold size={6.5} mt={-1}>{I18n.t('carLocation')}</Text>
                        {cityId && !cityOpen ? <Text color="secondaryText" size={6.5} mt={-1}>{cityId.name}</Text> : null}
                    </View>
                    <View>
                        {cityOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color="primary" size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color="#6B6B6B" size={12} />}
                    </View>
                </View>
                {!cityOpen ? null : city.isFetching ? <View stretch center><Indicator /></View> : city.data ?
                    <List flatlist
                        backgroundColor="transparent"
                        nestedScrollEnabled={true}
                        // noLottie
                        viewStyle={{ maxHeight: responsiveHeight(25) }}
                        noFlex
                        pb={1}
                        pt={2}
                        rowRenderer={(data, index) => (
                            <Row data={data} index={index} checked={cityId} onCheck={(val) => {
                                setCityId(val);
                            }} />
                        )} data={[{ id: -1, name: I18n.t('all') }, ...city.data]} /> : city.error ? <View stretch center><Text color="thirdly" size={6}>{I18n.t('ui-error')}</Text></View> : null}
            </View>
        );
    }

    let renderRange = () => {
        return (
            <View mh={4} backgroundColor={"bg"} mt={3} stretch ph={4} pv={2}>
                <View stretch row spaceBetween touchableOpacity onPress={() => {
                    setRangeOpen(!rangeOpen);
                }}>
                    <View flex stretch centerY>
                        <Text bold size={6.5} mt={-1}>{I18n.t('price')}</Text>
                        {range.to && range.from && range.edited && !rangeOpen ? <Text color="secondaryText" size={6} mt={-1}>{`${I18n.t('from')}: ${range.from} ${I18n.t('EG')} ${I18n.t('to')} ${range.to} ${I18n.t('EG')}`}</Text> : null}
                    </View>
                    <View>
                        {rangeOpen ? <Icon name="keyboard-arrow-up" type="MaterialIcons" color="primary" size={12} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color="#6B6B6B" size={12} />}
                    </View>
                </View>
                {rangeOpen ? <View stretch center mb={2}>
                    <View stretch spaceBetween row reverse={props.rtl} mt={1}>
                        <Text color="thirdly" size={6} bold>{range.from}</Text>
                        <Text color="thirdly" size={6} bold>{range.to}</Text>
                    </View>
                    <RangeSlider
                        style={{ alignSelf: 'stretch', marginHorizontal: moderateScale(4) }}
                        min={70000}
                        renderThumb={() => <View circleRadius={5} backgroundColor='white' bw={2} bc="thirdly" />}
                        renderRail={() => <View flex backgroundColor='#C5C5C5' height={0.8} />}
                        renderRailSelected={() => <View stretch backgroundColor='thirdly' height={0.8} />}
                        // renderLabel={(val) => <View stretch>
                        //   <Text color="thirdly" size={5.5} bold>{`${val} ${I18n.t('EG')}`}</Text>
                        // </View>}
                        onValueChanged={(low, high, fromUser) => {
                            if (fromUser) {
                                let edited = true;
                                if (low === 70000 && high === 700000) {
                                    edited = false;
                                }
                                setRange({ from: low, to: high, edited });
                            }
                        }}
                        low={range.from}
                        high={range.to}
                        step={1000}
                        max={700000} />
                </View> : null}
            </View>
        );
    }

    return (
        <Modal
            isVisible={props.visible}
            transparent
            onRequestClose={() => {
                props.changeState(false);
            }}
            useNativeDriver
            onBackdropPress={() => props.changeState(false)}
            onBackButtonPress={() => props.changeState(false)}
            style={{
                alignItems: 'center',
                justifyContent: 'flex-end',
                marginBottom: 0,
            }}>
            <View
                stretch
                center
                style={{ alignSelf: 'center', flexGrow: 1, maxHeight: responsiveHeight(88) }}
                width={100}
                backgroundColor="white">
                <Icon
                    type={'MaterialCommunityIcons'}
                    name={'close-thick'}
                    size={6.5}
                    circleRadius={6}
                    color="secondaryText"
                    pt={Platform.OS === 'ios' ? 2 : undefined}
                    backgroundColor="rgba(114,124,142,0.2)"
                    m={4}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        zIndex: 5000,
                    }}
                    onPress={() => {
                        props.changeState(false);
                    }}
                />
                <View flex stretch center>
                    <Text color="primaryText" size={7.5} bold mv={4}>{I18n.t('sendOtherOffers')}</Text>
                    <ScrollView flex stretch flexGrow nestedScrollEnabled={true}>
                        {renderBrands()}
                        {renderClass()}
                        {renderType()}
                        {renderModel()}
                        {renderStrType()}
                        {renderStatus()}
                        {renderExtColor()}
                        {renderInColor()}
                        {renderCity()}
                        {renderRange()}
                    </ScrollView>
                </View>

                <Button
                    title={I18n.t('follow')}
                    stretch
                    processing={loadingB}
                    mh={5}
                    height={7}
                    touchableOpacity
                    mb={6} mt={5}
                    bw={0}
                    onPress={() => {
                        // props.onDone(type, brandId, classId, strTypeId, status, extColorId, inColorId, cityId && cityId.id === -1 ? null : cityId, range, modelId);
                        onSubmit();
                    }}
                />
            </View>
        </Modal>
    );
}

const mapStateToProps = state => {
    return {
        rtl: state.lang.rtl,
        user: state.auth.user,
    };
};

export default connect(
    mapStateToProps,
    {},
)(ModalFollowOffer);
