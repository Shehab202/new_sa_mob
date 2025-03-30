import { Formik } from "formik";
import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { View, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, ScrollView, TouchableOpacity, Platform } from 'react-native';
import * as yup from 'yup';
import Images from "../../Assets/Images";
import { confirmChangeApi, confirmCodeApi, confirmCodeUpdatePhoneApi, confirmPhoneCodeApi, forgetPasswordByPhoneApi, updateProfileApi, verifyPhoneApi, verifyPhoneFromProfileApi, verifyPhonePasswordApi } from "../../Utils/api";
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
import { StackActions, useNavigation } from "@react-navigation/native";
import ShowMessage from "../../Utils/ShowMessage";
import { setTmpVerifyStorage } from "../../Redux/auth";
import { PASSWORD_REG_EXP, PHONE_REG_EXP } from "../../configs";
import { useSelector } from "react-redux";
import { convertArabicToEnglishNumbers } from "../../Utils/HelperFunctions";
import PasswordCheckComp from "../../Components/PasswordCheckComp";

export const ForgetPassword = (props) => {
    const { t, i18n } = useTranslation();
    const navigation = useNavigation();
    const { register, activation, socialLogin, sessionToken, onDone } = props.route.params || {};
    const { rtl } = useSelector(state => ({
        rtl: state.lang.rtl,
    }))
    const [phone, setPhone] = useState(props.route.params && props.route.params.phone ? props.route.params.phone : '');
    const [country, setCountry] = useState(props.route.params && props.route.params.country ?
        { countryCode: props.route.params.country.countryCode, cca2: props.route.params.country.cca2, flag: props.route.params.country.flag } : { countryCode: 'SA', cca2: '966', flag: 'flag-sa' });
    const [countryModalVisible, setCountryModalVisible] = useState(false);
    const [value, setValue] = useState('');
    const [codeConfirmed, setCodeConfirmed] = useState(false);
    const [verificationCode, setVerificationCode] = useState();
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [time, setTime] = useState(120);
    const [showSecure, setShowSecure] = useState(true);
    const [showSecureNew, setShowSecureNew] = useState(true);
    const [passBlurred, setPassBlurred] = useState(false);
    const ref = useBlurOnFulfill({ value, cellCount: 4 });
    const [fieldProps, getCellOnLayoutHandler] = useClearByFocusCell({
        value,
        setValue,
    });

    let timer = null;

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
        phone: yup.string().matches(PHONE_REG_EXP, `${t('Telephone number')} ${t('not_valid')}`).required(`${t('Telephone number')} ${t('required')}`),
    });

    let validationSchemaPassword = yup.object({
        password: yup.string()
            .matches(PASSWORD_REG_EXP, `${t('chars_and_numbers')}`).required(`${t('passwordV')} ${t('required1')}`),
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
        if (register && socialLogin) {
            updateProfileApi({ phone: `+${country.cca2}${values.phone}` }, sessionToken).then(res => {
                setLoading(false);
                console.log("RESONSE VERIFY:::: ", res);
                setPhone(values.phone);
                setTime(120);
                setTimeout(() => {
                    setTimer();
                }, 150);
            }).catch(error => {
                console.log("ERRRO:::: ", error);
                setLoading(false);
                ShowMessage(error, 'fail');
            })
        }
        else if (activation || register) {
            verifyPhoneApi({ phone: `+${country.cca2}${values.phone}` }).then(res => {
                setLoading(false);
                console.log("RESONSE VERIFY:::: ", res);
                setPhone(values.phone);
                setTime(120);
                setTimeout(() => {
                    setTimer();
                }, 150);
            }).catch(error => {
                console.log("ERRRO:::: ", error);
                setLoading(false);
                ShowMessage(error, 'fail');
            })
        }
        else {
            forgetPasswordByPhoneApi({ phone: `+${country.cca2}${values.phone}` }).then(res => {
                setLoading(false);
                setPhone(values.phone);
                setTime(120);
                setTimeout(() => {
                    setTimer();
                }, 150);
            }).catch(error => {
                console.log("ERRRO:::: ", error);
                setLoading(false);
                ShowMessage(error, 'fail');
            })
        }
    }

    let submitCode = (code) => {
        console.log("CODE:::: ", code);
        if (code.length < 4) {
            ShowMessage(t('codeNeeded'), 'fail');
            return;
        }
        setLoading(true);
        console.log("SUBMIT CODE:::: ", { phone: `+${country.cca2}${phone}`, code: code });
        if (register && !socialLogin) {
            confirmCodeApi({ phone: `+${country.cca2}${phone}`, code: code }).then(res => {
                setLoading(false);
                // setCodeConfirmed(true);
                if (timer) {
                    clearInterval(timer);
                }
                setTmpVerifyStorage({ phone: `+${country.cca2}${phone}`, code: res.code });
                props.navigation.dispatch(StackActions.replace('Signup'));
            }).catch(error => {
                setLoading(false);
                ShowMessage(error, 'fail');
            })
        }
        else if (activation || socialLogin) {
            console.log("SESSION::: ", sessionToken);
            confirmCodeUpdatePhoneApi({ phone: `+${country.cca2}${phone}`, code: code }, sessionToken).then(res => {
                setLoading(false);
                // setCodeConfirmed(true);
                if (timer) {
                    clearInterval(timer);
                }
                onDone(res, country);
            }).catch(error => {
                setLoading(false);
                ShowMessage(error, 'fail');
            })
        }
        else {
            verifyPhonePasswordApi({ phone: `+${country.cca2}${phone}`, code: code }).then(res => {
                // console.log("RES CODE::::: ", res);
                setLoading(false);
                setCodeConfirmed(true);
                setVerificationCode(res.code);
                if (timer) {
                    clearInterval(timer);
                }
            }).catch(error => {
                setLoading(false);
                ShowMessage(error, 'fail');
            })
        }
    }

    let submitThirdStep = (values) => {
        setLoading(true);
        // console.log("VERIFY CODE:::: ", verificationCode);
        console.log("DATA CHANGE PASS::: ", { phone: `+${country.cca2}${phone}`, password: values.password, code: verificationCode })
        confirmChangeApi({ phone: `+${country.cca2}${phone}`, password: values.password, code: verificationCode }).then(res => {
            setLoading(false);
            navigation.pop();
            ShowMessage(t('passwordChanged'), 'success');
        }).catch(error => {
            setLoading(false);
            ShowMessage(error, 'fail');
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
                            backgroundColor: "rgba(164, 164, 164, 0.12)", paddingHorizontal: scale(10), marginTop: scale(16)
                        }}>
                            <Text color="white" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('Telephone number')}</Text>
                            <View style={{ flex: 1, flexDirection: rtl ? 'row' : 'row-reverse' }}>
                                <Input {...props} name="phone" containerStyle={{ flex: 1, alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                    onChangeText={props.handleChange('phone')} keyboardType="number-pad" onBlur={props.handleBlur('phone')} placeholder={"123456789"} value={props.values.phone} />

                                <TouchableOpacity style={{ flexDirection: rtl ? 'row-reverse' : 'row', alignItems: 'center', marginTop: -scale(Platform.OS === 'ios' ? 2 : 8) }} onPress={() => setCountryModalVisible(true)}>
                                    <Flag countryCode={(country.countryCode).toUpperCase()} flagSize={responsiveFontSize(9)} />
                                    <Text color={colors.textSecondary} size={6.5} style={{ marginBottom: scale(2) }}>{`+`}</Text>
                                    <Text color={colors.textSecondary} size={6.5} style={{ marginBottom: scale(2) }}>{`${country.cca2}`}</Text>
                                    <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={9} style={{ marginTop: scale(Platform.OS === 'ios' ? 0 : 2) }} />
                                </TouchableOpacity>
                            </View>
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
                rootStyle={{ marginTop: scale(16), flexDirection: rtl ? 'row-reverse' : 'row' }}
                // Use `caretHidden={false}` when users can't paste a text value, because context menu doesn't appear
                value={value}
                onChangeText={(_val) => {
                    // console.log("VAL LENGTH:::: ", val);
                    let val = convertArabicToEnglishNumbers(_val);
                    if (val.length === 4) {
                        setValue(val);
                        submitCode(val);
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
                        submitCode(code);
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
                    if (timer) {
                        clearInterval(timer);
                        setTimer();
                    }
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
                                <Input {...props} name="password" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                    onChangeText={(text) => {
                                        props.handleChange('password')(text);
                                        setPassBlurred(false);
                                        setPassword(text);
                                    }} keyboardType="password" onBlur={() => {
                                        props.handleBlur('password');
                                        setPassBlurred(true);
                                    }} placeholder={"*********"} secureTextEntry={showSecure} />
                            </View>
                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                setShowSecure(!showSecure);
                            }}>
                                <Icon name={!showSecure ? "eye-off" : "eye"} type="Ionicons" size={10} style={{ paddingHorizontal: scale(10) }} color={colors.textTriary} />
                            </TouchableOpacity>
                        </View>
                        <View style={{ alignSelf: 'stretch' }}>
                            {/* {props.touched.password && props.errors.password ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.password && props.errors.password}</Text> : null} */}
                            <PasswordCheckComp dark password={password} hide={passBlurred} />
                        </View>

                        <View style={{
                            alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "rgba(223, 223, 223, 0.2)",
                            backgroundColor: "rgba(164, 164, 164, 0.12)", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                            paddingHorizontal: scale(10), marginTop: scale(12)
                        }}>
                            <View style={{ flex: 1 }}>
                                <Text color="white" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('confirmPassword')}</Text>
                                <Input {...props} name="confirmPassword" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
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
            <KeyboardAvoidingView style={{ flex: 1 }} enabled={Platform.OS === 'ios'} behavior="padding">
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
            </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
    );
}