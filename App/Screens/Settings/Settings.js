import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Header, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser, UserData } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import RNRestart from 'react-native-restart';
import { updateProfileApi } from '../../Utils/api';
import ShowMessage from '../../Utils/ShowMessage';
import { check, PERMISSIONS, request, openSettings } from 'react-native-permissions';
import notifee, { AuthorizationStatus } from "@notifee/react-native";

const Settings = (props) => {
    const { t, i18n } = useTranslation();
    const { rtl, user, token } = useSelector(state => ({
        rtl: state.lang.rtl,
        user: state.auth.user,
        token: state.auth.token,
    }));
    // const [notifActive, setNotifActive] = useState(user.notification);
    const [notifLoading, setNotifLoading] = useState(false);
    const [loadingLang, setLoadingLang] = useState(false);

    const dispatch = useDispatch();

    const toggleNotif = async () => {
        setNotifLoading(true);
        if (!user.notification) {
            if (Platform.OS === 'android') {
                try {
                    let checkResult = await check(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
                    console.log("CHECK RESULT:::: ", checkResult);
                    if (checkResult !== 'granted' && checkResult !== 'unavailable') {
                        let requestResult = await request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
                        console.log("REQUEST RESULT:::: ", requestResult);
                        if (requestResult === 'granted' || requestResult === 'unavailable') {
                            updateReceiveNotifStatus();
                        }
                        else {
                            setNotifLoading(false);
                            ShowMessage(t('allowNotifSettings'), 'info');
                        }
                    }
                    else {
                        updateReceiveNotifStatus();
                    }
                }
                catch (error) {
                    console.log("ERROR::: ", error);
                    ShowMessage(t('allowNotifSettings'), 'info');
                    setNotifLoading(false);
                    openSettings('notifications');
                }
            }
            else {
                try {
                    let response = await notifee.requestPermission();
                    if (response.authorizationStatus === AuthorizationStatus.AUTHORIZED) {
                        updateReceiveNotifStatus();
                    }
                    else {
                        ShowMessage(t('allowNotifSettings'), 'info');
                        setNotifLoading(false);
                        openSettings('notifications');
                    }
                }
                catch (error) {
                    ShowMessage(t('allowNotifSettings'), 'info');
                    setNotifLoading(false);
                    openSettings('notifications');
                }
            }
        }
        else {
            updateReceiveNotifStatus();
        }
    }

    const updateReceiveNotifStatus = () => {
        updateProfileApi({ notification: !user.notification }).then(res => {
            console.log("RES UPDATE:::: ", res);
            ShowMessage(!user.notification ? t('startNotification') : t('stopNotification'), 'success');
            UserData(res, true, true);
            setNotifLoading(false);
        }).catch(error => {
            ShowMessage(error, 'fail');
            setNotifLoading(false);
        })
    }

    const changeLang = (lang) => {
        if (token) {
            if (i18n.language === 'en' && lang === "ar") {
                setLoadingLang(true);
                updateProfileApi({ language: "ar" }).then(res => {
                    // console.log("RES::: ", res);
                    setLoadingLang(false);
                    setLangStorage(true);
                    UserData(res, true, true);
                    i18n.changeLanguage('ar').then(l => {
                        I18nManager.allowRTL(true);
                        I18nManager.forceRTL(true);
                        RNRestart.Restart();
                    });
                }).catch(error => {
                    setLoadingLang(false);
                    setLangStorage(true);
                    i18n.changeLanguage('ar').then(l => {
                        I18nManager.allowRTL(true);
                        I18nManager.forceRTL(true);
                        RNRestart.Restart();
                    });
                });
            }
            else if (i18n.language === 'ar' && lang === 'en') {
                setLoadingLang(true);
                updateProfileApi({ language: "en" }).then(res => {
                    // console.log("RES::: ", res);
                    setLoadingLang(false);
                    setLangStorage(false);
                    UserData(res, true, true);
                    i18n.changeLanguage('en').then(l => {
                        I18nManager.forceRTL(false);
                        I18nManager.allowRTL(false);
                        RNRestart.Restart();
                    });
                }).catch(error => {
                    setLoadingLang(false);
                    setLangStorage(false);
                    i18n.changeLanguage('en').then(l => {
                        I18nManager.forceRTL(false);
                        I18nManager.allowRTL(false);
                        RNRestart.Restart();
                    });
                });
            }
        }
        else {
            if (i18n.language === 'en' && lang === "ar") {
                setLangStorage(true);
                i18n.changeLanguage('ar').then(l => {
                    I18nManager.allowRTL(true);
                    I18nManager.forceRTL(true);
                    RNRestart.Restart();
                });
            }
            else if (i18n.language === 'ar' && lang === 'en') {
                setLangStorage(false);
                i18n.changeLanguage('en').then(l => {
                    I18nManager.forceRTL(false);
                    I18nManager.allowRTL(false);
                    RNRestart.Restart();
                });
            }
        }
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={t('Settings')} navigation={props.navigation} />
            <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: scale(8) }}>

                {notifLoading || loadingLang ? <View style={{ flex: 1, position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', zIndex: 201 }}>
                    <LottieLoading loading={true} />
                </View> : null}

                {token ? <View activeOpacity={0.8} style={{
                    alignSelf: "stretch", borderRadius: 20 + scale(5), paddingHorizontal: scale(5), marginTop: scale(8),
                    paddingVertical: scale(4), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                    backgroundColor: "#EDEDED", marginHorizontal: scale(20),
                }}
                    onPress={() => {
                    }}>
                    <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(10) }}>
                        <Image source={Images.notifImg} equalSize={5.5} resizeMode="contain" />
                    </View>

                    <View style={{ flex: 1, paddingHorizontal: scale(15), justifyContent: "center" }}>
                        <Text size={7} color={colors.textPrimary}>{t('Notifications')}</Text>
                    </View>
                    <View style={{ paddingHorizontal: scale(10) }}>
                        <Switch disabled={notifLoading} onPress={() => {
                            toggleNotif();
                        }} active={user.notification} />
                    </View>
                </View> : null}

                <View activeOpacity={0.8} style={{
                    alignSelf: "stretch", borderRadius: 20 + scale(5), paddingHorizontal: scale(5), marginTop: scale(10),
                    paddingVertical: scale(4), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                    backgroundColor: "#EDEDED", marginHorizontal: scale(20),
                }}>
                    <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(10) }}>
                        <Image source={Images.langImg} equalSize={6} resizeMode="contain" />
                    </View>

                    <View style={{ paddingHorizontal: scale(15), justifyContent: "center" }}>
                        <Text size={7} color={colors.textPrimary}>{t('Application language')}</Text>
                    </View>
                    <View style={{ paddingHorizontal: scale(10), flex: 1, flexDirection: 'row', alignItems: "center", justifyContent: "space-between" }}>
                        <View style={{ flex: 1, flexDirection: 'row', alignItems: "center" }}>
                            <RadioButton active={rtl} circle={5.5} innerSize={4} borderColor="#D0D0D0" backgroundColor="white" innerColor={colors.textSecondary}
                                borderWidth={0.5} disabled={loadingLang} toggle onPress={() => {
                                    changeLang("ar");
                                }} />
                            <Text size={6.5} style={{ paddingHorizontal: scale(4) }}>{"العربية"}</Text>
                        </View>

                        <View style={{ flex: 1, flexDirection: 'row', alignItems: "center" }}>
                            <RadioButton active={!rtl} circle={5.5} innerSize={4} borderColor="#D0D0D0" backgroundColor="white" innerColor={colors.textSecondary}
                                borderWidth={0.5} disabled={loadingLang} toggle onPress={() => {
                                    changeLang("en");
                                }} />
                            <Text size={6.5} style={{ paddingHorizontal: scale(4) }}>{"English"}</Text>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
}

export default Settings;