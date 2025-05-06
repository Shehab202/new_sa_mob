import React, { useState, useEffect, act } from "react";
import { useTranslation } from "react-i18next";
import { Keyboard, ScrollView, TouchableWithoutFeedback, View, TouchableOpacity, ActivityIndicator, Platform, Linking, KeyboardAvoidingView } from 'react-native';
import Images from "../../Assets/Images";
import { Button, Header, Icon, Image, Input, RadioButton, Text } from "../../Components";
import colors from "../../Utils/colors";
import defaultStyles from "../../Utils/defaultStyles";
import { Formik } from 'formik';
import * as yup from 'yup';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from "../../Utils/responsiveUtils";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import ShowMessage from "../../Utils/ShowMessage";
import { loginApi, loginSocialApi, signupApi } from "../../Utils/api";
import { setTmpVerifyStorage, setUser, UserData } from "../../Redux/auth";
import { PASSWORD_REG_EXP, WEB_LINK } from "../../configs";
import PasswordCheckComp from "../../Components/PasswordCheckComp";

const Signup = (props) => {
    const { t, i18n } = useTranslation();
    const navigation = useNavigation();
    const { tmpVerify, rtl } = useSelector(state => ({
        tmpVerify: state.auth.tmpVerify,
        rtl: state.lang.rtl,
    }));
    const { resume, fromIntro } = props.route.params || {};
    const [loading, setLoading] = useState(false);
    const [showSecure, setShowSecure] = useState(true);
    const [showSecureNew, setShowSecureNew] = useState(true);
    const [active, setActive] = useState(false);
    const [password, setPassword] = useState('');
    const [passBlurred, setPassBlurred] = useState(false);

    let validationSchema = yup.object({
        name: yup.string().required(`${t('name')} ${t('required')}`).min(3, `${t('nameValidation')}`),
        password: yup.string()
            .matches(PASSWORD_REG_EXP, `${t('chars_and_numbers')}`).required(`${t('passwordV')} ${t('required1')}`),
        r_password: yup.string().oneOf([password], t('must_match')).required(`${t('confirm password')} ${t('required1')}`),
    });

    const submit = (values) => {
        setLoading(true);
        let _values = { ...values, phone: tmpVerify.phone, code: tmpVerify.code };
        signupApi(_values).then(res => {
            UserData(res, true);
            setLoading(false);
            ShowMessage(t('registrationSuccess'), 'success');
            setTmpVerifyStorage({}, true);
            fromIntro ? navigation.replace('AppScreenNavigation') : props.navigation.pop(resume ? 2 : 2);
            setTimeout(() => {
                props.navigation.navigate('WelcomeModal');
            }, 2000);
        }).catch(error => {
            setLoading(false);
            ShowMessage(error, 'fail');
        })
    }

    return (
        <TouchableWithoutFeedback style={{ flex: 1 }} onPress={Keyboard.dismiss}>
            <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
                <Header title={t('new registration')} />
                <KeyboardAvoidingView style={{ flex: 1 }} enabled={Platform.OS === 'ios'} behavior="padding">
                    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled"
                        contentContainerStyle={{ paddingHorizontal: scale(20), ...defaultStyles.iosBottomMargin() }}>
                        <View style={{ alignItems: 'center', justifyContent: "center" }}>
                            <Image source={Images.logoBorder} equalSize={30} />
                            <Text color="white" size={8} style={{ paddingTop: scale(4) }}>{t('continueRegsterData')}</Text>
                        </View>

                        <Formik initialValues={{ name: '', email: '', password: '', r_password: '' }} validationSchema={validationSchema} onSubmit={(values) => {
                            submit(values);
                        }}>
                            {props => (
                                <View style={{ flex: 1 }}>

                                    <View style={{
                                        alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "rgba(223, 223, 223, 0.2)",
                                        backgroundColor: "rgba(164, 164, 164, 0.12)", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                                        paddingHorizontal: scale(10), marginTop: scale(12)
                                    }}>
                                        <View style={{ flex: 1 }}>
                                            <Text color="white" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('name')}</Text>
                                            <Input {...props} name="name" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                onChangeText={props.handleChange('name')} onBlur={props.handleBlur('name')} placeholder={t('name')} />
                                        </View>
                                    </View>
                                    {props.touched.name && props.errors.name ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.name && props.errors.name}</Text> : null}

                                    <View style={{
                                        alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "rgba(223, 223, 223, 0.2)",
                                        backgroundColor: "rgba(164, 164, 164, 0.12)", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                                        paddingHorizontal: scale(10), marginTop: scale(12)
                                    }}>
                                        <View style={{ flex: 1 }}>
                                            <Text color="white" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{`${t('email')} ${t('optional')}`}</Text>
                                            <Input {...props} name="email" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                onChangeText={props.handleChange('email')} keyboardType="email-address" onBlur={props.handleBlur('email')} placeholder={"username@mail.com"} />
                                        </View>
                                    </View>
                                    {props.touched.email && props.errors.email ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.email && props.errors.email}</Text> : null}

                                    <View style={{
                                        alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "rgba(223, 223, 223, 0.2)",
                                        backgroundColor: "rgba(164, 164, 164, 0.12)", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                                        paddingHorizontal: scale(10), marginTop: scale(12)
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
                                    {/* {props.touched.password && props.errors.password ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.password && props.errors.password}</Text> : null} */}
                                    <PasswordCheckComp dark password={password} hide={passBlurred} />

                                    <View style={{
                                        alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "rgba(223, 223, 223, 0.2)",
                                        backgroundColor: "rgba(164, 164, 164, 0.12)", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                                        paddingHorizontal: scale(10), marginTop: scale(12)
                                    }}>
                                        <View style={{ flex: 1 }}>
                                            <Text color="white" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('confirmPassword')}</Text>
                                            <Input {...props} name="r_password" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                onChangeText={props.handleChange('r_password')} keyboardType="password" onBlur={props.handleBlur('r_password')} placeholder={"*********"} secureTextEntry={showSecureNew} />
                                        </View>
                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                            setShowSecureNew(!showSecureNew);
                                        }}>
                                            <Icon name={!showSecureNew ? "eye-off" : "eye"} type="Ionicons" size={10} style={{ paddingHorizontal: scale(10) }} color={colors.textTriary} />
                                        </TouchableOpacity>
                                    </View>
                                    {props.touched.r_password && props.errors.r_password ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.r_password && props.errors.r_password}</Text> : null}

                                    <View style={{ marginTop: scale(16), flexDirection: 'row', }}>
                                        <RadioButton check active={active} borderRadius={7} borderColor={colors.textSecondary} size={5.5} innerSize={5.5} innerColor={colors.textSecondary} onPress={(val) => {
                                            setActive(val);
                                        }} />
                                        <View style={{ alignSelf: 'stretch', flexDirection: 'row', alignItems: "center", marginHorizontal: scale(10), paddingBottom: scale(4), flex: 1, flexWrap: 'wrap' }}>
                                            <Text color="white" size={8} style={{ lineHeight: lineScale(10) }}>{t('readTerms')}</Text>
                                            <Text color={colors.textSecondary} size={8} line style={{ lineHeight: lineScale(10) }} onPress={() => {
                                                Linking.openURL(`${WEB_LINK}/${rtl ? "ar" : "en"}/terms-and-conditions`);
                                                // navigation.navigate('Terms');
                                            }}>{t('terms and conditions')}</Text>
                                        </View>
                                    </View>

                                    <Button title={t('registration')} radius={22} elevation={0} style={[{ borderWidth: 2, borderColor: "white", marginTop: scale(12), paddingBottom: scale(8) }, Platform.OS === 'ios' ? { paddingTop: scale(4) } : {}]}
                                        backgroundColor={active ? colors.buttonPrimary : "rgba(255,255,255,0.5)"} size={8} color="white" onPress={props.handleSubmit} disabled={!active} loading={loading} />
                                </View>
                            )}
                        </Formik>
                    </ScrollView>
                </KeyboardAvoidingView>
            </View>
        </TouchableWithoutFeedback>
    );
}

export default Signup;