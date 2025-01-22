import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser, UserData } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { Formik } from 'formik';
import * as yup from 'yup';
import { PHONE_REG_EXP } from '../../configs';
import CountryPicker, { Flag } from 'react-native-country-picker-modal';
import { useNavigation } from '@react-navigation/native';
import { updateProfileApi, verifyPhoneApi } from '../../Utils/api';
import ShowMessage from '../../Utils/ShowMessage';

const PersonalProfile = (props) => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const { user, rtl } = useSelector(state => ({
        user: state.auth.user,
        rtl: state.lang.rtl,
    }));
    const [code, setCode] = useState('');
    const [countryCode, setCountryCode] = useState(user.countryCode);
    const [country, setCountry] = useState({ countryCode: user.countryKey, cca2: user.countryCode, flag: `flag-${(user.countryKey).toLowerCase()}` });
    const [countryModalVisible, setCountryModalVisible] = useState(false);
    const [loading, setLoading] = useState(false);

    let validationSchema = yup.object({
        name: yup.string().required(`${t('name')} ${t('required')}`).min(3, `${t('nameValidation')}`),
        phone: yup.string().matches(PHONE_REG_EXP, `${t('Telephone number')} ${t('not_valid')}`).required(`${t('Telephone number')} ${t('required')}`),
    });

    const updatePhone = (values, newUser) => {
        if (user.phone !== values.phone || country.cca2 !== user.countryCode) {
            setLoading(true);
            verifyPhoneApi({ phone: `+${country.cca2}${values.phone}` }).then(res => {
                console.log("RES VERIFY:::: ", res);
                setLoading(false);
                navigation.navigate('ForgetPassword', {
                    activation: true, phone: values.phone, country: country, onDone: (code) => {
                        setCode(code);
                        navigation.pop();
                        UserData({ ...newUser, phone: values.phone, countryCode: country.cca2, countryKey: country.countryCode }, true, true);
                        ShowMessage(t('Done edit Profile successfully'), 'success');
                    }
                });
            }).catch(error => {
                console.log("ERRRO VERIFY:::: ", error);
                setLoading(false);
                ShowMessage(error, 'fail');
            })
            return;
        }
        else {
            ShowMessage(t('Done edit Profile successfully'), 'success');
            UserData(newUser, true, true);
            setLoading(false);
        }
    }

    const onSubmit = (values) => {
        setLoading(true);
        let _values = { ...values, phone: `+${country.cca2}${values.phone}` };
        console.log("VALUES:::: ", _values);
        updateProfileApi(_values).then(res => {
            console.log("RES UPDATE:::: ", res);
            updatePhone(values, res);
        }).catch(error => {
            ShowMessage(error, 'fail');
            setLoading(false);
        })
    }

    return (
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
            <Formik initialValues={{ name: user.name, phone: user.phone, email: user.email }} validationSchema={validationSchema} onSubmit={(values) => {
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
                                    <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('name')}</Text>
                                    <Input {...props} name="name" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4) }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                        onChangeText={props.handleChange('name')} onBlur={props.handleBlur('name')} placeholder={t('name')} cursorColor="black" style={{ color: "black" }} value={props.values.name} />
                                </View>
                            </View>
                            {props.touched.name && props.errors.name ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.name && props.errors.name}</Text> : null}

                            <View style={{
                                alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(12),
                            }}>
                                <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('Telephone number')}</Text>
                                <View style={{ flex: 1, flexDirection: rtl ? 'row' : 'row-reverse' }}>
                                    <Input {...props} name="phone" containerStyle={{ flex: 1, alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4) }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                        onChangeText={props.handleChange('phone')} keyboardType="number-pad" onBlur={props.handleBlur('phone')} placeholder={"123456789"} cursorColor="black" style={{ color: "black" }} value={props.values.phone} />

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
                                alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                backgroundColor: "white", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                                paddingHorizontal: scale(10), marginTop: scale(12),
                            }}>
                                <View style={{ flex: 1 }}>
                                    <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('email')}</Text>
                                    <Input {...props} name="email" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4) }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                        onChangeText={props.handleChange('email')} keyboardType="email-address" onBlur={props.handleBlur('email')} placeholder={"username@mail.com"} cursorColor="black" style={{ color: "black" }} value={props.values.email} />
                                </View>
                            </View>
                            {props.touched.email && props.errors.email ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4) }}>{props.touched.email && props.errors.email}</Text> : null}

                            <TouchableOpacity activeOpacity={0.8} style={{
                                alignSelf: "stretch", borderRadius: 20 + scale(5), paddingHorizontal: scale(5), marginTop: scale(12),
                                paddingVertical: scale(5), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                                backgroundColor: "#EDEDED",
                            }} onPress={() => {
                                navigation.navigate('DeleteAccountModal');
                            }}>
                                <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(9.5) }}>
                                    <Image source={Images.deleteIcon} equalSize={6} resizeMode="contain" />
                                </View>

                                <View style={{ flex: 1, paddingHorizontal: scale(10), justifyContent: "center" }}>
                                    <Text size={7} color={colors.highlight} style={{ lineHeight: lineScale(10) }}>{t('deleteAccount')}</Text>
                                </View>

                                {<Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={7} reverse style={{ paddingHorizontal: scale(10) }} />}
                            </TouchableOpacity>
                        </View>
                        <View style={{
                            alignSelf: 'stretch', elevation: 2, backgroundColor: "white",
                            borderWidth: Platform.OS === 'ios' ? 0 : 1, marginTop: scale(12), borderColor: "rgba(0, 0, 0, 0.11)",
                            ...defaultStyles.elevationGame(0.6, "#000000"), ...defaultStyles.iosBottomMargin()
                        }}>
                            <Button title={t('save')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2} loading={loading}
                                style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }} onPress={props.handleSubmit} />
                        </View>
                    </View>
                )}
            </Formik>
            {countryModalVisible && <CountryPicker visible={countryModalVisible} withFilter={true} countryCode={country.countryCode} onClose={() => { setCountryModalVisible(false) }}
                onSelect={(data) => {
                    setCountry({ countryCode: data.cca2, cca2: data.callingCode[0], flag: data.flag });
                }} excludeCountries={['AQ', 'IL']} />}
        </ScrollView>
    );
}

export default PersonalProfile;