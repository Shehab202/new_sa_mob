/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect } from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Button, Icon, Form, Input, Picker, showSuccess, showError } from '../../ui';
import RadioButton from '../RadioButton';
import colors from '../../ui/defaults/colors';
import { useDispatch, useSelector } from 'react-redux';
import { Platform } from 'react-native';
import { validationSchema } from './validationSendOffer';
import { API_ENDPOINT } from '../../configs';
import axios from 'axios';
import { refreshList } from '../../actions/list';

export default function ModalSendOffer(props) {
    const { brand, classId, model, phone, carType, prodId } = props;
    const [loading, setLoading] = useState(false);
    // const [brandSt, setBrandSt] = useState(brand ? brand : null);
    const [brandSt, setBrandSt] = useState(null);
    // const [classSt, setClassSt] = useState(classId ? classId : null);
    const [classSt, setClassSt] = useState(null);
    // const [carTypeSt, setCarTypeSt] = useState(carType ? carType : null);
    const [carTypeSt, setCarTypeSt] = useState(null);
    // const [modelSt, setModelSt] = useState(model ? model : null);
    const [modelSt, setModelSt] = useState(null);

    const { rtl, lang, user } = useSelector(state => ({
        rtl: state.lang.rtl,
        lang: state.lang.lang,
        user: state.auth.user,
    }));

    const dispatch = useDispatch();

    let onSubmit = (values) => {
        console.log("VALUES:::: ", { ...values, user: user.id });
        setLoading(true);
        axios.post(`${API_ENDPOINT}/subscription`, { ...values, user: user.id }).then(res => {
            setLoading(false);
            showSuccess(I18n.t('doneSentSuccessfully'));
            dispatch(refreshList('subList'));
            setTimeout(() => {
                props.onDone();
            }, 500);
        }).catch(error => {
            console.log("ERROR::: ", error);
            setLoading(false);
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

    const renderForm = ({ injectFormProps, handleSubmit, errors, setFieldValue }) => (
        <View stretch mt={4} mh={4}>
            <Input
                {...injectFormProps('phone')}
                label={I18n.t('Telephone number')}
                phone height={7} borderRadius={0} size={6.5}
                borderWidth={0.5} bc="#D9D9D9" labelBGC={"white"}
            />

            <View stretch pt={3}>
                <View style={{ position: 'absolute', left: rtl ? undefined : 10, right: rtl ? 10 : undefined, top: 0, zIndex: 500 }}
                    backgroundColor='white' center>
                    <Text color="primaryText" size={6.5} ph={2} bold>{I18n.t('brand')}</Text>
                </View>
                <Picker
                    // setInitialValueAfterFetch={brandSt ? brandSt : brand}
                    backgroundColor="white"
                    stretch
                    // flex
                    //bw={0}
                    //bc="#858F96"
                    ph={5}
                    size={6.5}
                    height={7}
                    color="primaryText"
                    farArrow
                    bw={1} bc="#D9D9D9" borderRadius={0}
                    // backgroundColor="primary"
                    onChange={async (value) => {
                        setFieldValue('brand', value.id);
                        if (brandSt !== value.id) {
                            await setFieldValue('class', '');
                            await setFieldValue('carType', '');
                            setCarTypeSt(null);
                            setClassSt(null);
                        }
                        setBrandSt(value.id);
                    }}
                    error={errors.brand}
                    showSearchFilter
                    isObject
                    apiRequest={{
                        url: `${API_ENDPOINT}/brand?all=true`,
                        headers: {
                            'Accept-Language': lang,
                        },
                        params: {},
                        responseResolver: response => {
                            return {
                                data: response.data.data,
                            };
                        },
                        transformData: item => ({
                            label: item.name,
                            value: item,
                        }),
                    }}
                />
            </View>

            {brandSt ? <View stretch pt={3}>
                <View style={{ position: 'absolute', left: rtl ? undefined : 10, right: rtl ? 10 : undefined, top: 0, zIndex: 500 }}
                    backgroundColor='white' center>
                    <Text color="primaryText" size={6.5} ph={2} bold>{I18n.t('class')}</Text>
                </View>
                <Picker
                    // setInitialValueAfterFetch={classSt ? classSt : classId}
                    backgroundColor="white"
                    stretch
                    // flex
                    //bw={0}
                    //bc="#858F96"
                    ph={5}
                    size={6.5}
                    height={7}
                    color="primaryText"
                    farArrow
                    bw={1} bc="#D9D9D9" borderRadius={0}
                    // backgroundColor="primary"
                    onChange={async value => {
                        await setFieldValue('class', value.id);
                        if (classSt !== value.id) {
                            await setFieldValue('carType', '');
                            setCarTypeSt(null);
                        }
                        setClassSt(value.id);
                    }}
                    error={errors.class}
                    showSearchFilter
                    isObject
                    apiRequest={{
                        url: `${API_ENDPOINT}/class`,
                        headers: {
                            'Accept-Language': lang,
                        },
                        params: {
                            // brand: brandSt ? brandSt : brand,
                            all: true,
                            brand: brandSt,
                        },
                        responseResolver: response => {
                            return {
                                data: response.data.data,
                            };
                        },
                        transformData: item => ({
                            label: item.name,
                            value: item,
                        }),
                    }}
                />
            </View> : null}

            {classSt ? <View stretch pt={3}>
                <View style={{ position: 'absolute', left: rtl ? undefined : 10, right: rtl ? 10 : undefined, top: 0, zIndex: 500 }}
                    backgroundColor='white' center>
                    <Text color="primaryText" size={6.5} ph={2} bold>{I18n.t('carType')}</Text>
                </View>
                <Picker
                    // setInitialValueAfterFetch={carTypeSt ? carTypeSt : carType}
                    backgroundColor="white"
                    stretch
                    // flex
                    //bw={0}
                    //bc="#858F96"
                    ph={5}
                    size={6.5}
                    height={7}
                    color="primaryText"
                    farArrow
                    bw={1} bc="#D9D9D9" borderRadius={0}
                    // backgroundColor="primary"
                    onChange={async value => {
                        await setFieldValue('carType', value.id);
                        setCarTypeSt(value.id);
                    }}
                    error={errors.carType}
                    showSearchFilter
                    isObject
                    apiRequest={{
                        url: `${API_ENDPOINT}/carType`,
                        headers: {
                            'Accept-Language': lang,
                        },
                        params: {
                            // classId: classSt ? classSt : classId,
                            all: true,
                            classId: classSt
                        },
                        responseResolver: response => {
                            return {
                                data: response.data.data,
                            };
                        },
                        transformData: item => ({
                            label: item.name,
                            value: item,
                        }),
                    }}
                />
            </View> : null}

            <View stretch pt={3}>
                <View style={{ position: 'absolute', left: rtl ? undefined : 10, right: rtl ? 10 : undefined, top: 0, zIndex: 500 }}
                    backgroundColor='white' center>
                    <Text color="primaryText" size={6.5} ph={2} bold>{I18n.t('model')}</Text>
                </View>
                <Picker
                    // setInitialValueAfterFetch={modelSt ? modelSt : model}
                    backgroundColor="white"
                    stretch
                    // flex
                    //bw={0}
                    //bc="#858F96"
                    ph={5}
                    size={6.5}
                    height={7}
                    color="primaryText"
                    farArrow
                    bw={1} bc="#D9D9D9" borderRadius={0}
                    // backgroundColor="primary"
                    onChange={value => {
                        setFieldValue('model', value.id);
                        setModelSt(value.id);
                    }}
                    error={errors.model}
                    showSearchFilter
                    isObject
                    apiRequest={{
                        url: `${API_ENDPOINT}/model?all=true`,
                        headers: {
                            'Accept-Language': lang,
                        },
                        params: {},
                        responseResolver: response => {
                            return {
                                data: response.data.data,
                            };
                        },
                        transformData: item => ({
                            label: item.name,
                            value: item,
                        }),
                    }}
                />
            </View>

            <Button
                title={I18n.t('Send')}
                backgroundColor="primary"
                stretch
                touchableOpacity
                pv={2}
                mv={5}
                bw={0}
                elevation={4}
                onPress={loading ? null : handleSubmit}
                processing={loading}
            />
        </View>
    );

    return (
        <Modal
            isVisible={props.visible}
            transparent
            onRequestClose={() => {
                props.changeState(false);
            }}
            useNativeDriver
            avoidKeyboard
            onBackdropPress={() => props.changeState(false)}
            onBackButtonPress={() => props.changeState(false)}
            style={{
                alignItems: 'center',
                justifyContent: 'center',
                margin: 0,
            }}>
            <View
                stretch
                style={{ alignSelf: 'center' }}
                center
                width={90}
                backgroundColor="white"
                touchableOpacity
                disabled
                onPress={() => { }}>
                <View stretch center mh={5}>
                    <Text bold size={7} mt={3} mb={5} color="primaryText">
                        {I18n.t('sendOffers')}
                    </Text>

                    <Text color="thirdly" alignCenter bold size={6.5}>{I18n.t('sendOfferMessage')}</Text>
                </View>
                <Icon
                    type={'MaterialCommunityIcons'}
                    name={'close-thick'}
                    size={6.5}
                    circleRadius={6}
                    color="secondaryText"
                    pt={Platform.OS === 'ios' ? 3 : undefined}
                    backgroundColor="rgba(114,124,142,0.2)"
                    m={4}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                    }}
                    onPress={() => {
                        props.changeState(false);
                    }}
                />

                <Form
                    schema={{
                        class: '',
                        brand: '',
                        phone: phone ? `${phone}` : '',
                        model: '',
                        carType: '',
                    }}
                    onSubmit={onSubmit}
                    render={renderForm}
                    validationSchema={validationSchema}
                />

                {/* <Button
                    stretch
                    mh={5}
                    mv={6}
                    backgroundColor={'primary'}
                    title={I18n.t('send')}
                    color={'white'}
                    touchableOpacity
                    elevation={4}
                    onPress={() => {
                        props.onDone();
                    }}
                /> */}
            </View>
        </Modal>
    );
}
