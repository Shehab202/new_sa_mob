import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Linking, Platform, KeyboardAvoidingView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import { contactUsApi, contactUsApiNoToken, getBranchesApi } from '../../Utils/api';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import ShowMessage from '../../Utils/ShowMessage';
import { Formik } from 'formik';
import * as yup from 'yup';
import CountryPicker, { Flag } from 'react-native-country-picker-modal';
import { useNavigation } from '@react-navigation/native';
import { PHONE_REG_EXP } from '../../configs';

const ContactUs = props => {
    const { t, i18n } = useTranslation();
    const navigation = useNavigation();
    const { rtl, company, user, token } = useSelector((state) => ({
        rtl: state.lang.rtl,
        company: state.auth.company,
        user: state.auth.user,
        token: state.auth.token,
    }));
    const [loading, setLoading] = useState(false);
    const [country, setCountry] = useState(user && user.countryKey ? { countryCode: user.countryKey, cca2: user.countryCode, flag: `flag-${(user.countryKey).toLowerCase()}` } : { countryCode: 'SA', cca2: '966', flag: 'flag-sa' });
    const [countryModalVisible, setCountryModalVisible] = useState(false);
    const [type, setType] = useState();

    let validationSchema = yup.object({
        name: yup.string().required(`${t('name')} ${t('required')}`),
        phone: yup.string().matches(PHONE_REG_EXP, `${t('Telephone number')} ${t('not_valid')}`).required(`${t('Telephone number')} ${t('required')}`),
        email: yup.string().required(`${t('E-mail')} ${t('required')}`).email(`${t('E-mail')} ${t('not_valid')}`),
        type: yup.string().required(`${t('subject')} ${t('required')}`),
        notes: yup.string().required(`${t('notes')} ${t('required1')}`)
    });

    const socialMapping = {
        "facebook": Images.facebookCU,
        "linkedin": Images.linkedCU,
        "twitter": Images.XCU,
        "youtube": Images.youtubeCU,
        "tiktok": Images.tiktokCU,
        "instagram": Images.instaCU,
        "snapchat": Images.snapCU,
        "pinterest": Images.pinterestCU
    }

    const renderSocialLinks = () => {
        // console.log("COMPANY::::: ", company);
        if (company.contactUs && company.contactUs.socials) {
            let _links = Object.keys(company.contactUs.socials).map((item) => {
                if (item === 'website' || item === 'whatsapp') {
                    return;
                }
                return (
                    <TouchableOpacity key={item} activeOpacity={0.8} onPress={() => {
                        Linking.openURL(`${company.contactUs.socials[item]}`);
                    }} style={{ marginHorizontal: scale(5) }}>
                        <Image
                            source={socialMapping[item]}
                            // source={Images.facebookCU}
                            equalSize={7.5} resizeMode="contain" />
                    </TouchableOpacity>
                );
            });

            return (
                <View style={{ flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20), justifyContent: "center", marginTop: scale(12) }}>
                    {_links}
                </View>
            );
        }
        return;
    }

    const submit = (values) => {
        setLoading(true);

        contactUsApi({ ...values, phone: `+${country.cca2}${values.phone}` }).then(res => {
            setLoading(false);
            ShowMessage(t('Sent successfully'));
            navigation.pop();
        }).catch(error => {
            setLoading(false);
            ShowMessage(error, 'fail');
        })
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={t('contactUs')} />
            <KeyboardAvoidingView style={{ flex: 1 }} enabled={Platform.OS === 'ios'} behavior="padding">
                <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
                    <Image source={Images.logoBorder} equalSize={28} style={{ alignSelf: 'center' }} resizeMode="contain" />
                    {renderSocialLinks()}

                    <View style={{ flex: 1, borderTopRightRadius: 20, borderTopLeftRadius: 20, backgroundColor: "white", marginTop: scale(16) }}>
                        <View style={{ paddingHorizontal: scale(20), marginTop: scale(12), alignItems: 'center' }}>
                            <Text bold size={8.5} style={{ lineHeight: lineScale(11) }}>{t('sendMessage')}</Text>
                            <Text color="#666666" size={7} style={{ lineHeight: lineScale(9), marginTop: scale(4), textAlign: "center" }}>{`${t('sendMessageText')}`}</Text>
                        </View>

                        <Formik initialValues={{ name: user ? user.name : '', phone: user && user.phone ? user.phone : '', email: user ? user.email : '', type: '', notes: '' }} validationSchema={validationSchema} onSubmit={(values) => {
                            submit(values);
                        }}>
                            {props => (
                                <View style={{ flex: 1, }}>
                                    <View style={{
                                        alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                        backgroundColor: "white", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                                        paddingHorizontal: scale(10), marginTop: scale(12), marginHorizontal: scale(20)
                                    }}>
                                        <View style={{ flex: 1 }}>
                                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('name')}</Text>
                                            <Input {...props} name="name" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                onChangeText={props.handleChange('name')} onBlur={props.handleBlur('name')} placeholder={t('name')} cursorColor="black" style={{ color: "black" }} value={props.values.name} />
                                        </View>
                                    </View>
                                    {props.touched.name && props.errors.name ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4), marginHorizontal: scale(20) }}>{props.touched.name && props.errors.name}</Text> : null}

                                    <View style={{
                                        alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                        backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(12), marginHorizontal: scale(20),
                                    }}>
                                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('Telephone number')}</Text>
                                        <View style={{ flex: 1, flexDirection: rtl ? 'row' : 'row-reverse' }}>
                                            <Input {...props} name="phone" containerStyle={{ flex: 1, alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                onChangeText={props.handleChange('phone')} keyboardType="number-pad" onBlur={props.handleBlur('phone')} placeholder={"123456789"} cursorColor="black" style={{ color: "black" }} value={props.values.phone} />

                                            <TouchableOpacity style={{ flexDirection: rtl ? 'row-reverse' : 'row', alignItems: 'center', marginTop: -scale(Platform.OS === 'ios' ? 2 : 8) }} onPress={() => setCountryModalVisible(true)}>
                                                <Flag countryCode={(country.countryCode).toUpperCase()} flagSize={responsiveFontSize(9)} />
                                                <Text color={colors.textSecondary} size={6.5} style={{ marginBottom: scale(2) }}>{`+`}</Text>
                                                <Text color={colors.textSecondary} size={6.5} style={{ marginBottom: scale(2) }}>{`${country.cca2}`}</Text>
                                                <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={9} style={{ marginTop: scale(Platform.OS === 'ios' ? 0 : 2) }} />
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                    {props.touched.phone && props.errors.phone ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4), marginHorizontal: scale(20) }}>{props.touched.phone && props.errors.phone}</Text> : null}

                                    <View style={{
                                        alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                        backgroundColor: "white", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                                        paddingHorizontal: scale(10), marginTop: scale(12), marginHorizontal: scale(20)
                                    }}>
                                        <View style={{ flex: 1 }}>
                                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('email')}</Text>
                                            <Input {...props} name="email" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                onChangeText={props.handleChange('email')} keyboardType="email-address" onBlur={props.handleBlur('email')} placeholder={"username@mail.com"} cursorColor="black" style={{ color: "black" }} value={props.values.email} />
                                        </View>
                                    </View>
                                    {props.touched.email && props.errors.email ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4), marginHorizontal: scale(20) }}>{props.touched.email && props.errors.email}</Text> : null}

                                    <TouchableOpacity activeOpacity={0.8} onPress={() => {
                                        navigation.navigate('TypesModal', {
                                            onApply: (type) => {
                                                console.log("TYPE::: ", type);
                                                props.setFieldValue('type', type.id);
                                                setType(type);
                                            }
                                        })
                                    }} style={{
                                        alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                        backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(12), marginHorizontal: scale(20)
                                    }}>
                                        <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('subject')}</Text>
                                        <View style={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4), justifyContent: "center" }}>
                                            <Text color={type ? "black" : "#8D8D8D"} size={6.5} style={{ lineHeight: lineScale(7.5), paddingHorizontal: scale(4) }}>{type ? t(`${type.name}`) : t('chooseS')}</Text>
                                        </View>
                                    </TouchableOpacity>
                                    {props.touched.type && props.errors.type ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4), marginHorizontal: scale(20) }}>{props.touched.type && props.errors.type}</Text> : null}

                                    <View style={{
                                        alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                        backgroundColor: "white", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                                        paddingHorizontal: scale(10), marginTop: scale(12), marginHorizontal: scale(20)
                                    }}>
                                        <View style={{ flex: 1 }}>
                                            <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(7.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('notes')}</Text>
                                            <Input {...props} name="notes" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                                onChangeText={props.handleChange('notes')} onBlur={props.handleBlur('notes')} placeholder={t('writeYourNotes')} multiline cursorColor="black"
                                                style={{ color: "black", textAlignVertical: "top", height: scaledHeight(10), paddingTop: 0 }} />
                                        </View>
                                    </View>
                                    {props.touched.notes && props.errors.notes ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(4), marginHorizontal: scale(20) }}>{props.touched.notes && props.errors.notes}</Text> : null}

                                    <View style={{
                                        alignSelf: 'stretch', elevation: 2, backgroundColor: "white",
                                        borderWidth: Platform.OS === 'ios' ? 0 : 1, marginTop: scale(12), borderColor: "rgba(0, 0, 0, 0.11)",
                                        ...defaultStyles.elevationGame(0.6, "#A1A1A1"), ...defaultStyles.iosBottomMargin()
                                    }}>
                                        <Button title={t('send')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2} loading={loading}
                                            style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }} onPress={props.handleSubmit} />
                                    </View>
                                </View>
                            )}
                        </Formik>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
            {countryModalVisible && <CountryPicker visible={countryModalVisible} withFilter={true} countryCode={country.countryCode} onClose={() => { setCountryModalVisible(false) }}
                onSelect={(data) => {
                    setCountry({ countryCode: data.cca2, cca2: data.callingCode[0], flag: data.flag });
                }} excludeCountries={['AQ', 'IL']} />}
        </View>
    );
}

export default ContactUs;