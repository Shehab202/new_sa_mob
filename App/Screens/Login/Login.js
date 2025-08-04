import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Keyboard, ScrollView, TouchableWithoutFeedback, View, TouchableOpacity, ActivityIndicator, Platform } from 'react-native';
import Images from "../../Assets/Images";
import { Button, Header, Icon, Image, Input, RadioButton, Text } from "../../Components";
import colors from "../../Utils/colors";
import defaultStyles from "../../Utils/defaultStyles";
import { facebookLogin, googleLogin } from "../../Utils/SocialLogin";
import appleAuth, {
    AppleButton,
    AppleAuthRequestScope,
    AppleAuthRequestOperation,
} from '@invertase/react-native-apple-authentication';
import { Formik } from 'formik';
import * as yup from 'yup';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from "../../Utils/responsiveUtils";
import CountryPicker, { Flag } from 'react-native-country-picker-modal';
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import ShowMessage from "../../Utils/ShowMessage";
import { loginApi, loginSocialApi } from "../../Utils/api";
import { setUser, UserData } from "../../Redux/auth";
import { PHONE_REG_EXP } from "../../configs";

const Login = (props) => {
    const { t, i18n } = useTranslation();
    const navigation = useNavigation();
    const { rtl, version, tmpVerify } = useSelector(state => ({
        rtl: state.lang.rtl,
        version: state.network.version,
        tmpVerify: state.auth.tmpVerify,
    }));
    const { fromIntro } = props.route.params || {};
    const [country, setCountry] = useState({ countryCode: 'SA', cca2: '966', flag: 'flag-sa' });
    const [countryModalVisible, setCountryModalVisible] = useState(false);
    const [loading, setLoading] = useState(false);
    const [loadingSocial, setLoadingSocial] = useState(false);
    const [phone, setPhone] = useState('');
    const [showSecure, setShowSecure] = useState(true);
    const [remember, setRemember] = useState(true);

    let validationSchema = yup.object({
        phone: yup.string().matches(PHONE_REG_EXP, `${t('Telephone number')} ${t('not_valid')}`).required(`${t('Telephone number')} ${t('required')}`),
        password: yup.string().required(`${t('passwordV')} ${t('required1')}`),
    });

    const signIn = async () => {
        // start a login request
        try {
            const appleAuthRequestResponse = await appleAuth.performRequest({
                requestedOperation: AppleAuthRequestOperation.LOGIN,
                requestedScopes: [
                    AppleAuthRequestScope.EMAIL,
                    AppleAuthRequestScope.FULL_NAME,
                ],
            });

            // console.log("APPLE DATA::: ", appleAuthRequestResponse);

            let data = {
                provider_id: `ap${appleAuthRequestResponse.user}`,
                provider: 'apple',
            };
            if (appleAuthRequestResponse.email) {
                data.email = appleAuthRequestResponse.email;
            }
            // else {
            //   data.email = `ap${appleAuthRequestResponse.user}@apple.com`;
            // }
            if (appleAuthRequestResponse.fullName.familyName && appleAuthRequestResponse.fullName.givenName) {
                data.name =
                    appleAuthRequestResponse.fullName.givenName +
                    ' ' +
                    appleAuthRequestResponse.fullName.familyName;
            }
            // data.version = version;
            // data.type = Platform.OS;
            if (appleAuthRequestResponse.identityToken) {
                data.idToken = appleAuthRequestResponse.identityToken;
                setLoadingSocial(true);
                onSubmitSocialMedia(data);
            } else {
                ShowMessage(t('Authentication problem with apple'), 'fail');
            }
        } catch (error) {
            ShowMessage(t('Authentication problem with apple'), 'fail');
        }
    };

    const submit = (values) => {
        let data = { ...values, phone: `+${country.cca2}${values.phone}` };
        console.log("VALUES:::: ", data);
        setLoading(true);
        loginApi(data).then(res => {
            console.log("RESPONSE::: ", res);
            if (res && res.ok) {
                UserData(res.data, remember);
                ShowMessage(t('loginSuccess'), 'success');
                fromIntro ? navigation.replace('AppScreenNavigation') : props.navigation.pop();
            }
            else {
                ShowMessage(res.data.message, 'fail');
            }
            setLoading(false);
        }).catch(error => {
            setLoading(false);
            ShowMessage(t('error'), 'fail');
            console.log("ERROR:::: ", error);
        })
    }

    const onSubmitSocialMedia = (data) => {
        console.log("DATA:::: ", data);
        loginSocialApi(data).then(res => {
            console.log("RESPONSE::: ", res);
            if (res && res.ok) {
                if (!res.data.user.mobile) {
                    navigation.navigate('ForgetPassword', {
                        socialLogin: true, sessionToken: res.data.session.id, register: true, onDone: (user, c) => {
                            UserData({
                                user: user,
                                session: res.data.session
                            }, remember);
                            ShowMessage(t('loginSuccess'));
                            fromIntro ? navigation.replace('AppScreenNavigation') : props.navigation.pop(2);
                            setTimeout(() => {
                                navigation.navigate('WelcomeModal');
                            }, 2000);
                        }
                    });
                    setLoadingSocial(false);
                    return;
                }
                UserData(res.data, remember);
                ShowMessage(t('loginSuccess'));
                fromIntro ? navigation.replace('AppScreenNavigation') : props.navigation.pop();
            }
            else {
                ShowMessage(res.data.message, 'fail');
            }
            setLoadingSocial(false);
        }).catch(error => {
            setLoadingSocial(false);
            ShowMessage(t('error'), 'fail');
            console.log("ERROR:::: ", error);
        })
    }


    return (
        // <TouchableWithoutFeedback style={{ flex: 1 }} onPress={Keyboard.dismiss}>
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary, ...defaultStyles.iosPadding() }}>
            <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ ...defaultStyles.iosBottomMargin() }}>
                <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', marginTop: scale(30) }}>
                    <Image source={Images.logoBorder} equalSize={35} />
                    <Text color="white" size={8}>{t('Login')}</Text>
                </View>
                <Formik initialValues={{ phone: '', password: '' }} validationSchema={validationSchema} onSubmit={(values) => {
                    submit(values);
                }}>
                    {props => (
                        <View style={{ alignSelf: 'stretch', paddingHorizontal: scale(20), marginTop: scale(20) }}>
                            <View style={{
                                alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "rgba(223, 223, 223, 0.2)",
                                backgroundColor: "rgba(164, 164, 164, 0.12)", paddingHorizontal: scale(10),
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
                            {props.touched.phone && props.errors.phone ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.phone && props.errors.phone}</Text> : null}

                            <View style={{
                                alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "rgba(223, 223, 223, 0.2)",
                                backgroundColor: "rgba(164, 164, 164, 0.12)", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                                paddingHorizontal: scale(10), marginTop: scale(12)
                            }}>
                                <View style={{ flex: 1 }}>
                                    <Text color="white" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('passwordV')}</Text>
                                    <Input {...props} name="password" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                        onChangeText={props.handleChange('password')} keyboardType="password" onBlur={props.handleBlur('password')} placeholder={"*********"} secureTextEntry={showSecure} />
                                </View>
                                <TouchableOpacity activeOpacity={1} onPress={() => {
                                    setShowSecure(!showSecure);
                                }}>
                                    <Icon name={!showSecure ? "eye-off" : "eye"} type="Ionicons" size={10} style={{ paddingHorizontal: scale(10) }} color={colors.textTriary} />
                                </TouchableOpacity>
                            </View>
                            {props.touched.password && props.errors.password ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.password && props.errors.password}</Text> : null}

                            <View style={{ marginTop: scale(10), flexDirection: 'row', alignItems: 'center' }}>
                                <RadioButton check active={remember} borderRadius={7} borderColor={colors.textSecondary} size={5.5} innerSize={5.5} innerColor={colors.textSecondary} onPress={(val) => {
                                    setRemember(val);
                                }} />
                                <Text color="white" size={8} style={{ marginHorizontal: scale(10), paddingBottom: scale(4) }}>{t('Remember me')}</Text>
                            </View>

                            <Button title={t('enter')} radius={22} elevation={0} style={[{ borderWidth: 2, borderColor: "white", marginTop: scale(12), paddingBottom: scale(8) }, Platform.OS === 'ios' ? { paddingTop: scale(4) } : {}]} backgroundColor={colors.buttonPrimary}
                                size={8} color="white" onPress={props.handleSubmit} loading={loading} />

                            <Button title={t('Forgot your password ?')} style={{ borderWidth: 0, marginTop: scale(12) }} size={8} color={colors.textSecondary} onPress={() => {
                                navigation.navigate('ForgetPassword');
                            }} />
                        </View>
                    )}
                </Formik>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'stretch', marginHorizontal: scale(20), marginTop: scale(5) }}>
                    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                        <View style={{ alignSelf: 'stretch', borderBottomWidth: 1.5, borderColor: "rgba(255, 255, 255, 0.2)" }} />
                    </View>
                    <Text size={7} color="white" style={{ marginHorizontal: scale(10) }}>{t('through')}</Text>
                    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                        <View style={{ alignSelf: 'stretch', borderBottomWidth: 1.5, borderColor: "rgba(255, 255, 255, 0.2)" }} />
                    </View>
                </View>

                <View style={{ alignSelf: "stretch", marginTop: scale(12), alignItems: 'center', justifyContent: 'center', flexDirection: 'row' }}>

                    {Platform.OS === 'ios' ? <TouchableOpacity activeOpacity={0.8} onPress={() => {
                        signIn();
                    }} disabled={loadingSocial || loading} style={{ backgroundColor: "white", alignItems: 'center', justifyContent: "center", marginHorizontal: scale(4), ...defaultStyles.circle(12) }}>
                        {loadingSocial ? <ActivityIndicator color={"black"} /> : <Image source={Images.apple} equalSize={5} resizeMode="contain" />}
                    </TouchableOpacity> : null}
                    <TouchableOpacity activeOpacity={0.8} onPress={() => {
                        googleLogin((data) => {
                            setLoadingSocial(true);
                            onSubmitSocialMedia(data);
                        }, error => {
                            setLoadingSocial(false);
                            ShowMessage(t('error'), 'fail');
                        })
                    }} disabled={loadingSocial || loading} style={[Platform.OS === 'ios' ? { backgroundColor: colors.whiteOpacity, alignItems: 'center', justifyContent: "center", marginHorizontal: scale(4), ...defaultStyles.circle(12) }
                        : {
                            flex: 1, marginTop: scale(10), borderWidth: 1.5, borderColor: "rgba(255, 255, 255, 0.24)",
                            marginHorizontal: scale(20), borderRadius: scale(22), paddingBottom: scale(5), paddingTop: scale(5)
                        }]}>
                        {loadingSocial ? <ActivityIndicator color={"white"} style={Platform.OS === 'ios' ? {} : { paddingVertical: scale(10) }} /> : Platform.OS === 'ios' ? <Image source={Images.google} equalSize={6} resizeMode="contain" />
                            : <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                                <View style={{ backgroundColor: colors.whiteOpacity, alignItems: 'center', justifyContent: "center", marginHorizontal: scale(4), ...defaultStyles.circle(10) }}>
                                    <Image source={Images.google} equalSize={5.5} resizeMode="contain" />
                                </View>
                                <Text color="white" size={8} style={{ paddingHorizontal: scale(4), paddingBottom: scale(6) }}>{t('loginByGoogle')}</Text>
                            </View>}
                    </TouchableOpacity>
                </View>

                <Button style={{
                    marginTop: scale(12), borderWidth: 1.5, borderColor: "rgba(255, 255, 255, 0.24)", paddingBottom: scale(8),
                    paddingTop: scale(8), flexDirection: 'row', marginHorizontal: scale(20)
                }} disabled={loadingSocial || loading} radius={22} onPress={() => {
                    // console.log("TMP VERIFY::: ", tmpVerify);
                    if (tmpVerify.code) {
                        navigation.navigate('Signup', { resume: true, fromIntro: fromIntro });
                        ShowMessage(t('continueRegistration'), 'info');
                    }
                    else {
                        navigation.navigate('ForgetPassword', { register: true });
                    }
                }}>
                    <Text size={8} color="white">{t('noAccount?')}</Text>
                    <View style={{ marginHorizontal: scale(3) }} />
                    <Text size={8} color={colors.textSecondary} onPress={() => {
                        // console.log("TMP VERIFY::: ", tmpVerify);
                        if (tmpVerify.code) {
                            navigation.navigate('Signup', { resume: true, fromIntro: fromIntro });
                            ShowMessage(t('continueRegistration'), 'info');
                        }
                        else {
                            navigation.navigate('ForgetPassword', { register: true });
                        }
                    }}>{t('createNewAccount')}</Text>
                </Button>

                <Button style={{
                    marginTop: scale(12), borderWidth: 1.5, borderColor: "rgba(255, 255, 255, 0.24)", paddingBottom: scale(8),
                    paddingTop: scale(8), flexDirection: 'row', marginHorizontal: scale(20)
                }} disabled={loadingSocial || loading} radius={22} onPress={() => { fromIntro ? navigation.replace('AppScreenNavigation') : navigation.pop() }}>
                    <Icon type="AntDesign" name="user" color="white" size={10} />
                    <Text size={8} color="white" style={{ paddingHorizontal: scale(4) }}>{t('continueAsVisitor')}</Text>
                </Button>
            </ScrollView>
            {countryModalVisible && <CountryPicker visible={countryModalVisible} withFilter={true} countryCode={country.countryCode} onClose={() => { setCountryModalVisible(false) }}
                onSelect={(data) => {
                    setCountry({ countryCode: data.cca2, cca2: data.callingCode[0], flag: data.flag });
                }} excludeCountries={['AQ', 'IL']} />}
        </View>
        // </TouchableWithoutFeedback>
    );
}

export default Login;