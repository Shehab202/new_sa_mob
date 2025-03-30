import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { Formik } from 'formik';
import * as yup from 'yup';
import { PASSWORD_REG_EXP, PHONE_REG_EXP } from '../../configs';
import { useNavigation } from '@react-navigation/native';
import { changePasswordApi } from '../../Utils/api';
import ShowMessage from '../../Utils/ShowMessage';
import PasswordCheckComp from '../../Components/PasswordCheckComp';

const ChangePassword = (props) => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const { user, rtl } = useSelector(state => ({
        user: state.auth.user,
        rtl: state.lang.rtl,
    }));
    const [password, setPassword] = useState();
    const [loading, setLoading] = useState(false);
    const [showSecure, setShowSecure] = useState(true);
    const [showSecureNew, setShowSecureNew] = useState(true);
    const [showSecureNewRepeat, setShowSecureNewRepeat] = useState(true);
    const [passBlurred, setPassBlurred] = useState(false);

    let validationSchema = yup.object({
        current_password: yup.string().required(`${t('passwordV')} ${t('required1')}`),
        new_password: yup.string()
            .matches(PASSWORD_REG_EXP, `${t('chars_and_numbers')}`).required(`${t('passwordV')} ${t('required1')}`),
        confirm_password: yup.string().oneOf([password], t('must_match')).required(`${t('confirmPassword')} ${t('required1')}`),
    });

    let onSubmit = (values) => {
        setLoading(true);
        changePasswordApi(values).then(res => {
            ShowMessage(t('Done change password Successfully'), 'success');
            setLoading(false);
        }).catch(error => {
            ShowMessage(error, 'fail');
            setLoading(false);
        });
    }

    return (
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
            <Formik initialValues={{ current_password: "", new_password: "", confirm_password: "" }} validationSchema={validationSchema} onSubmit={(values) => {
                onSubmit(values);
            }}>
                {props => (
                    <View style={{ flex: 1 }}>
                        <View style={{ flex: 1, marginHorizontal: scale(20) }}>
                            <View style={{
                                alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                backgroundColor: "white", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                                paddingHorizontal: scale(10), marginTop: scale(12),
                            }}>
                                <View style={{ flex: 1 }}>
                                    <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('Current password')}</Text>
                                    <Input {...props} name="current_password" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                        onChangeText={props.handleChange('current_password')} onBlur={props.handleBlur('current_password')} placeholder={"*********"} cursorColor="black" style={{ color: "black" }}
                                        keyboardType="password" secureTextEntry={showSecure} />
                                </View>
                                <TouchableOpacity activeOpacity={1} onPress={() => {
                                    setShowSecure(!showSecure);
                                }}>
                                    <Icon name={!showSecure ? "eye-off" : "eye"} type="Ionicons" size={10} style={{ paddingHorizontal: scale(10) }} color={"#C9CECF"} />
                                </TouchableOpacity>
                            </View>
                            {props.touched.current_password && props.errors.current_password ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.current_password && props.errors.current_password}</Text> : null}

                            <View style={{
                                alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                backgroundColor: "white", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                                paddingHorizontal: scale(10), marginTop: scale(12),
                            }}>
                                <View style={{ flex: 1 }}>
                                    <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('newPassword')}</Text>
                                    <Input {...props} name="new_password" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                        onChangeText={(text) => {
                                            props.handleChange('new_password')(text);
                                            setPassBlurred(false);
                                            setPassword(text);
                                        }} onBlur={() => {
                                            props.handleBlur('new_password');
                                            setPassBlurred(true);
                                        }} placeholder={"*********"} cursorColor="black" style={{ color: "black" }}
                                        keyboardType="password" secureTextEntry={showSecureNew} />
                                </View>
                                <TouchableOpacity activeOpacity={1} onPress={() => {
                                    setShowSecureNew(!showSecureNew);
                                }}>
                                    <Icon name={!showSecureNew ? "eye-off" : "eye"} type="Ionicons" size={10} style={{ paddingHorizontal: scale(10) }} color={"#C9CECF"} />
                                </TouchableOpacity>
                            </View>
                            {/* {props.touched.new_password && props.errors.new_password ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.new_password && props.errors.new_password}</Text> : null} */}
                            <PasswordCheckComp password={password} hide={passBlurred} />

                            <View style={{
                                alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                backgroundColor: "white", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                                paddingHorizontal: scale(10), marginTop: scale(12),
                            }}>
                                <View style={{ flex: 1 }}>
                                    <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('confirm password')}</Text>
                                    <Input {...props} name="confirm_password" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                        onChangeText={props.handleChange('confirm_password')} onBlur={props.handleBlur('confirm_password')} placeholder={"*********"} cursorColor="black" style={{ color: "black" }}
                                        keyboardType="password" secureTextEntry={showSecureNewRepeat} />
                                </View>
                                <TouchableOpacity activeOpacity={1} onPress={() => {
                                    setShowSecureNewRepeat(!showSecureNewRepeat);
                                }}>
                                    <Icon name={!showSecureNewRepeat ? "eye-off" : "eye"} type="Ionicons" size={10} style={{ paddingHorizontal: scale(10) }} color={"#C9CECF"} />
                                </TouchableOpacity>
                            </View>
                            {props.touched.confirm_password && props.errors.confirm_password ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.confirm_password && props.errors.confirm_password}</Text> : null}
                        </View>
                        <View style={{
                            alignSelf: 'stretch', elevation: 2, backgroundColor: "white",
                            borderWidth: Platform.OS === 'ios' ? 0 : 1, marginTop: scale(12), borderColor: "rgba(0, 0, 0, 0.11)",
                            ...defaultStyles.elevationGame(0.6, "#A1A1A1"), ...defaultStyles.iosBottomMargin()
                        }}>
                            <Button title={t('save')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2} loading={loading}
                                style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }} onPress={props.handleSubmit} />
                        </View>
                    </View>
                )}
            </Formik>
        </ScrollView>
    );
}

export default ChangePassword;