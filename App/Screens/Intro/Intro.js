import { CommonActions, StackActions } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, I18nManager, Platform, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Icon, Image, Text } from '../../Components';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import { scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import RNRestart from 'react-native-restart';
import { setInitialized, updateUser } from '../../Redux/auth';
import { updateProfileApi } from '../../Utils/api';
import defaultStyles from '../../Utils/defaultStyles';
import FastImage from "react-native-fast-image";

const Intro = (props) => {
    const { rtl } = useSelector((state) => state.lang);
    const { t, i18n } = useTranslation();
    const [loadingLang, setLoadingLang] = useState(false);
    const dispatch = useDispatch();

    const changeLang = (lang) => {
        if (i18n.language === 'en' && lang === "ar") {
            setLoadingLang(true);
            updateProfileApi({ language: "ar" }).then(res => {
                setLoadingLang(false);
                setLangStorage(true);
                dispatch(updateUser({ user: res }));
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
                setLoadingLang(false);
                setLangStorage(false);
                dispatch(updateUser({ user: res }));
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

    return (
        <View style={{
            flex: 1, ...defaultStyles.iosPadding()
        }}>

            <LinearGradient colors={["#000000", "rgba(0,0,0,0)"]} start={{ x: 0, y: Platform.OS === 'ios' ? 0.2 : 0 }} end={{ x: 0, y: 1 }}
                style={{ position: 'absolute', left: 0, right: 0, top: 0, height: scaledHeight(28), zIndex: -1 }} />

            <View style={{
                flexDirection: rtl ? 'row' : 'row-reverse', alignItems: 'center', justifyContent: 'space-between',
                paddingHorizontal: scale(20), marginTop: scale(8)
            }}>
                <Image source={Images.logoWithTextImg} width={48} height={8} />
                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    changeLang(rtl ? "en" : "ar");
                }} style={{
                    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.textSecondary,
                    width: scaledWidth(11), height: scaledWidth(11), borderRadius: scaledWidth(11) / 2,
                }}>
                    {loadingLang ? <ActivityIndicator color="white" /> : <Text color="white" size={7}>{rtl ? "EN" : "AR"}</Text>}
                </TouchableOpacity>
            </View>

            <Image source={Images.carGif} style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, zIndex: -2 }} resizeMode="cover" />

            {/* <LinearGradient colors={["rgba(255,255,255,0)", "#FFFFFF"]} start={{ x: 0, y: 0 }} end={{ x: 0, y: 0.5 }}
                style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: scaledHeight(38), zIndex: -1 }} /> */}

            <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center', paddingHorizontal: scale(20), paddingBottom: scaledHeight(17) }}>

                <Button elevation={2} backgroundColor={colors.buttonPrimary} style={[{
                    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                    alignSelf: 'stretch', marginHorizontal: scale(5), marginBottom: scale(10)
                }, Platform.OS === 'ios' ? { paddingTop: scale(5), paddingBottom: scale(5) } : {}]} radius={30} color={"white"} size={7.5} onPress={() => {
                    setInitialized();
                    props.navigation.dispatch(props.navigation.replace('AppScreenNavigation', { screen: "Login", params: { fromIntro: true } }));
                }}>
                    <Text size={8} color="white" style={{ paddingHorizontal: scale(4) }}>{t('Login')}</Text>
                </Button>

                <Button elevation={2} backgroundColor={colors.buttonPrimary} style={[{
                    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                    alignSelf: 'stretch', marginHorizontal: scale(5)
                }, Platform.OS === 'ios' ? { paddingTop: scale(5), paddingBottom: scale(5) } : {}]} radius={30} color={"white"} size={7.5} onPress={() => {
                    setInitialized();
                    props.navigation.dispatch(
                        StackActions.replace("AppScreenNavigation")
                    );
                }}>
                    <Icon type="AntDesign" name="user" color="white" size={9} />
                    <Text size={8} color="white" style={{ paddingHorizontal: scale(4) }}>{t('enterAsVisitor')}</Text>
                </Button>
            </View>

        </View>
    );
}

export default Intro;