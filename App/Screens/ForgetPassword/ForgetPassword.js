import { Formik } from "formik";
import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { View, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, ScrollView, TouchableOpacity, Platform } from 'react-native';
import * as yup from 'yup';
import Images from "../../Assets/Images";
import { confirmChangeApi, confirmCodeApi, confirmPhoneCodeApi, forgetPasswordByPhoneApi, verifyPhoneApi, verifyPhoneFromProfileApi } from "../../Utils/api";
import colors from "../../Utils/colors";
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from "../../Utils/responsiveUtils";
import { Icon, Text, Input, CodeInput, Image, Header, Button } from "../../Components";
import {
    CodeField,
    Cursor,
    useBlurOnFulfill,
    useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import defaultStyles from "../../Utils/defaultStyles";
import CountryPicker, { Flag } from 'react-native-country-picker-modal';
import { useNavigation } from "@react-navigation/native";

export const ForgetPassword = (props) => {
    const { t, i18n } = useTranslation();
    const navigation = useNavigation();
    const { register, activation } = props.route.params || {};
    const [phone, setPhone] = useState(props.verifyPhone ? props.verifyPhone : '');
    const [country, setCountry] = useState({ countryCode: 'SA', cca2: '966', flag: 'flag-sa' });
    const [countryModalVisible, setCountryModalVisible] = useState(false);
    const [value, setValue] = useState('');
    const [codeConfirmed, setCodeConfirmed] = useState(false);
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [time, setTime] = useState(120);
    const [showSecure, setShowSecure] = useState(true);
    const [showSecureNew, setShowSecureNew] = useState(true);
    const ref = useBlurOnFulfill({ value, cellCount: 4 });
    const [fieldProps, getCellOnLayoutHandler] = useClearByFocusCell({
        value,
        setValue,
    });

    let timer = null;
    const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

    useEffect(() => {
        if (activation) {
            // submitFirstStep({ phone: props.verifyPhone });
            setTime(120);
            setTimeout(() => {
                setTimer();
            }, 150);
        }
        return () => clearInterval(timer);
    }, []);

    let validationSchema = yup.object({
        phone: yup.string().matches(phoneRegExp, `${t('Telephone number')} ${t('not_valid')}`).required(`${t('Telephone number')} ${t('required')}`),
    });

    let validationSchemaPassword = yup.object({
        password: yup.string().required(`${t('password')} ${t('required1')}`).min(6, `${t('password')} ${t('password_length')} 6 ${t('chars_and_numbers')}`),
        confirmPassword: yup.string().oneOf([password], t('must_match')).required(`${t('confirmPassword')} ${t('required1')}`),
    });

    const setTimer = () => {
        if (timer) {
            return;
        }
        timer = setInterval(() => {
            setTime(prev => {
                // console.log("TIMER:::: ", prev);
                if (prev <= 0) {
                    // console.log("TIMER ENDED:::: ");
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            })
        }, 1000);
    }

    const renderTimer = () => {
        let min = parseInt(time / 60);
        let sec = parseInt(time - (min * 60));
        return `${min > 9 ? min : `0${min}`}:${sec > 9 ? sec : `0${sec}`}`;
    }

    let submitFirstStep = (values) => {
        setLoading(true);
        if (activation && !props.fromProfile) {
            verifyPhoneApi({ phone: values.phone, type: 'CLIENT', countryCode: country.cca2 }).then(res => {
                setLoading(false);
                setPhone(values.phone);
                setTime(120);
                setTimeout(() => {
                    setTimer();
                }, 150);
            }).catch(error => {
                console.log("ERRRO:::: ", error);
                setLoading(false);
                Navigation.showOverlay(error, 'fail');
            })
        }
        else if (activation && props.fromProfile) {
            verifyPhoneFromProfileApi({ phone: values.phone, type: 'CLIENT', countryCode: country.cca2 }).then(res => {
                // console.log("RES verifyPhoneFromProfileApi::::: ", res);
                setLoading(false);
                setPhone(values.phone);
                setTime(120);
                setTimeout(() => {
                    setTimer();
                }, 150);
            }).catch(error => {
                console.log("ERRRO:::: ", error);
                setLoading(false);
                Navigation.showOverlay(error, 'fail');
            })
        }
        else {
            forgetPasswordByPhoneApi({ phone: values.phone, type: 'CLIENT', countryCode: country.cca2 }).then(res => {
                setLoading(false);
                setPhone(values.phone);
                setTime(120);
                setTimeout(() => {
                    setTimer();
                }, 150);
            }).catch(error => {
                console.log("ERRRO:::: ", error);
                setLoading(false);
                Navigation.showOverlay(error, 'fail');
            })
        }
    }

    let submitCode = (code) => {
        console.log("CODE:::: ", code);
        if (code.length < 4) {
            Navigation.showOverlay(t('codeNeeded'), 'fail');
            return;
        }
        setLoading(true);
        if (activation) {
            confirmPhoneCodeApi({ phone: phone, type: 'CLIENT', code: code, countryCode: country.cca2 }).then(res => {
                // console.log("RES CODE::::: ", res);
                setLoading(false);
                props.onDone(props.verifyPhone);
                if (timer) {
                    clearInterval(timer);
                }
                Navigation.pop();
            }).catch(error => {
                setLoading(false);
                Navigation.showOverlay(error, 'fail');
            })
        }
        else {
            confirmCodeApi({ phone: phone, type: 'CLIENT', code: code, countryCode: country.cca2 }).then(res => {
                setLoading(false);
                setCodeConfirmed(true);
                if (timer) {
                    clearInterval(timer);
                }
            }).catch(error => {
                setLoading(false);
                Navigation.showOverlay(error, 'fail');
            })
        }
    }

    let submitThirdStep = (values) => {
        setLoading(true);
        confirmChangeApi({ phone: phone, type: 'CLIENT', password: values.password, countryCode: country.cca2 }).then(res => {
            setLoading(false);
            Navigation.pop();
            Navigation.showOverlay(t('passwordChanged'));
        }).catch(error => {
            setLoading(false);
            Navigation.showOverlay(error, 'fail');
        })
    }

    const firstStep = (
        <View style={{ flex: 1, alignSelf: 'stretch' }}>
            <Formik initialValues={{ phone: '' }} validationSchema={validationSchema} onSubmit={(values) => {
                submitFirstStep(values);
            }}>
                {props => (
                    <View style={{ alignSelf: 'stretch', alignItems: 'center' }}>
                        <Text size={7} color={"white"} style={{ textAlignVertical: "center", textAlign: "center" }}>{register || activation ? t('enterPhoneToGetActiveCode') : t('enterPhoneToGetCode')}</Text>
                        <View style={{
                            alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "rgba(223, 223, 223, 0.2)",
                            backgroundColor: "rgba(164, 164, 164, 0.12)", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                            paddingHorizontal: scale(10), marginTop: scale(16)
                        }}>
                            <View style={{ flex: 1 }}>
                                <Text color="white" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('Telephone number')}</Text>
                                <Input {...props} name="phone" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4) }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                    onChangeText={props.handleChange('phone')} keyboardType="number-pad" onBlur={props.handleBlur('phone')} placeholder={"123456789"} />
                            </View>
                            <TouchableOpacity style={{ flexDirection: 'row-reverse', alignItems: 'center' }} onPress={() => setCountryModalVisible(true)}>
                                <Flag countryCode={(country.countryCode).toUpperCase()} flagSize={responsiveFontSize(9)} flagStyle={{ width: scaledWidth(7), marginEnd: 0, marginStart: 0, marginBottom: 2 }} />
                                <Text color={colors.textSecondary} size={6.5}>{`+`}</Text>
                                <Text color={colors.textSecondary} size={6.5}>{`${country.cca2}`}</Text>
                                <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={9} />
                            </TouchableOpacity>
                        </View>
                        <View style={{ alignSelf: 'stretch' }}>
                            {props.touched.phone && props.errors.phone ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.phone && props.errors.phone}</Text> : null}
                        </View>

                        <Button title={register || activation ? t('send') : t('next')} radius={22} elevation={0} style={[{ alignSelf: 'stretch', borderWidth: 2, borderColor: "white", marginTop: scale(25), paddingBottom: scale(8) }, Platform.OS === 'ios' ? { paddingTop: scale(4) } : {}]} backgroundColor={colors.buttonPrimary}
                            size={8} color="white" loading={loading} onPress={props.handleSubmit} />
                    </View>
                )}
            </Formik>
        </View>
    );

    const secondStep = (
        <View style={{ alignSelf: 'stretch', alignItems: 'center' }}>
            <Text color={"white"} size={7} style={{ textAlignVertical: "center", textAlign: "center" }}>{register || activation ? t('weSentActiveCodeToPhone') : t('weSentCodeToPhone')}</Text>
            {Platform.OS === 'ios' ? <CodeField
                ref={ref}
                {...fieldProps}
                rootStyle={{ marginTop: scale(16), flexDirection: 'row-reverse' }}
                // Use `caretHidden={false}` when users can't paste a text value, because context menu doesn't appear
                value={value}
                onChangeText={(val) => {
                    // console.log("VAL LENGTH:::: ", val);
                    if (val.length === 4) {
                        setValue(val);
                        // submitCode(val);
                        if (register) {
                            navigation.navigate('Signup', { phone: phone });
                        }
                        else {
                            setCodeConfirmed(true);
                        }
                    }
                    else {
                        setValue(val);
                    }
                }}
                cellCount={4}
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                renderCell={({ index, symbol, isFocused }) => (
                    <Text
                        key={index}
                        bold
                        color="white"
                        size={9}
                        style={[{
                            marginHorizontal: scale(5), width: scaledWidth(16), height: scaledHeight(6), overflow: 'hidden',
                            textAlignVertical: 'center', textAlign: 'center', paddingTop: scale(8), borderColor: "rgba(230, 233, 234, 0.13)", borderWidth: 1,
                        }, { backgroundColor: "rgba(164, 164, 164, 0.12)", borderRadius: 10 }]}
                        onLayout={getCellOnLayoutHandler(index)}>
                        {symbol || (isFocused ? <Cursor /> : null)}
                    </Text>
                )}
            />
                :
                <CodeInput style={{ marginHorizontal: scale(10), marginTop: scale(16) }}
                    codeStyle={{
                        marginHorizontal: scale(5), borderColor: "rgba(230, 233, 234, 0.13)", borderWidth: 1, fontFamily: 'helvetica-neue-w23-for-sky-bd',
                        backgroundColor: "rgba(164, 164, 164, 0.12)", borderRadius: 10, height: scaledHeight(7), fontSize: responsiveFontSize(8)
                    }} onChange={(code) => {
                        setValue(code);
                    }} onDone={(code) => {
                        setValue(code);
                        if (register) {
                            navigation.navigate('Signup', { phone: phone });
                        }
                        else {
                            setCodeConfirmed(true);
                        }
                    }} />}

            <Text color={"white"} style={{ marginTop: scale(15) }} size={8}>{renderTimer()}</Text>
            {time === 0 ? <Button style={{ borderWidth: 0 }} onPress={() => {
                submitFirstStep({ phone: phone })
            }}>
                <Text color={colors.textSecondary} style={{ textDecorationLine: 'underline' }} size={7}>{t('resentCode')}</Text>
            </Button> : null}

            <Button title={register || activation ? t('confirm') : t('next')} radius={22} elevation={0} style={[{ alignSelf: 'stretch', borderWidth: 2, borderColor: "white", marginTop: scale(12), paddingBottom: scale(8) }, Platform.OS === 'ios' ? { paddingTop: scale(4) } : {}]} backgroundColor={colors.buttonPrimary}
                size={8} color="white" loading={loading} onPress={() => {
                    submitCode(value);
                }} />
        </View>
    );

    const thirdStep = (
        <View style={{ flex: 1, flexGrow: 1, alignSelf: 'stretch' }}>
            <Formik initialValues={{ password: '', confirmPassword: '' }} validationSchema={validationSchemaPassword} onSubmit={(values) => {
                submitThirdStep(values);
            }}>
                {props => (
                    <View style={{ alignSelf: 'stretch', alignItems: 'center' }}>
                        <Text color={"white"} size={7} style={{ textAlignVertical: "center", textAlign: "center" }}>{t('enternewPassword')}</Text>

                        <View style={{
                            alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "rgba(223, 223, 223, 0.2)",
                            backgroundColor: "rgba(164, 164, 164, 0.12)", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                            paddingHorizontal: scale(10), marginTop: scale(16)
                        }}>
                            <View style={{ flex: 1 }}>
                                <Text color="white" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('passwordV')}</Text>
                                <Input {...props} name="password" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4) }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                    onChangeText={(text) => {
                                        props.handleChange('password')(text);
                                        setPassword(text);
                                    }} keyboardType="password" onBlur={props.handleBlur('password')} placeholder={"*********"} secureTextEntry={showSecure} />
                            </View>
                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                setShowSecure(!showSecure);
                            }}>
                                <Icon name={!showSecure ? "eye-off" : "eye"} type="Ionicons" size={10} style={{ paddingHorizontal: scale(10) }} color={colors.textTriary} />
                            </TouchableOpacity>
                        </View>
                        <View style={{ alignSelf: 'stretch' }}>
                            {props.touched.password && props.errors.password ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.password && props.errors.password}</Text> : null}
                        </View>

                        <View style={{
                            alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "rgba(223, 223, 223, 0.2)",
                            backgroundColor: "rgba(164, 164, 164, 0.12)", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                            paddingHorizontal: scale(10), marginTop: scale(12)
                        }}>
                            <View style={{ flex: 1 }}>
                                <Text color="white" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('confirmPassword')}</Text>
                                <Input {...props} name="confirmPassword" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4) }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                    onChangeText={props.handleChange('confirmPassword')} keyboardType="password" onBlur={props.handleBlur('password')} placeholder={"*********"} secureTextEntry={showSecureNew} />
                            </View>
                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                setShowSecureNew(!showSecureNew);
                            }}>
                                <Icon name={!showSecureNew ? "eye-off" : "eye"} type="Ionicons" size={10} style={{ paddingHorizontal: scale(10) }} color={colors.textTriary} />
                            </TouchableOpacity>
                        </View>
                        <View style={{ alignSelf: 'stretch' }}>
                            {props.touched.confirmPassword && props.errors.confirmPassword ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.confirmPassword && props.errors.confirmPassword}</Text> : null}
                        </View>

                        <Button title={t('save')} radius={22} elevation={0} style={[{ alignSelf: 'stretch', borderWidth: 2, borderColor: "white", marginTop: scale(25), paddingBottom: scale(8) }, Platform.OS === 'ios' ? { paddingTop: scale(4) } : {}]} backgroundColor={colors.buttonPrimary}
                            size={8} color="white" loading={loading} onPress={props.handleSubmit} />
                    </View>
                )}
            </Formik>
        </View>
    );

    return (
        <TouchableWithoutFeedback style={{ flex: 1 }} onPress={Keyboard.dismiss}>
            <ScrollView style={{ flex: 1, backgroundColor: colors.statusBarPrimary }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps={'handled'}>
                <Header title={register ? t('new registration') : ''} />
                <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' }}>
                    <Image source={activation || register ? Images.phoneCode : Images.lock} equalSize={30} resizeMode="contain" />
                </View>
                <View style={{ flex: 1, alignSelf: 'stretch', paddingHorizontal: scale(20) }}>
                    <View style={{ alignItems: 'center', justifyContent: 'center', alignSelf: 'center', paddingTop: scale(20), paddingBottom: scale(5) }}>
                        <Text bold size={8.5} color="white">{activation || register ? firstStep ? t('Telephone number') : t('activatePhoneNumber') : t('Forgot your password ?')}</Text>
                    </View>
                    {phone && codeConfirmed ? thirdStep : phone ? secondStep : firstStep}
                </View>
                {countryModalVisible && <CountryPicker visible={countryModalVisible} withFilter={true} countryCode={country.countryCode} onClose={() => { setCountryModalVisible(false) }}
                    onSelect={(data) => {
                        setCountry({ countryCode: data.cca2, cca2: data.callingCode[0], flag: data.flag });
                    }} excludeCountries={['AQ', 'IL']} />}
            </ScrollView>
        </TouchableWithoutFeedback>
    );
}