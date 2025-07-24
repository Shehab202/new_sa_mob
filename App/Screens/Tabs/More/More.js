import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, Linking } from 'react-native';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Button, Header, Icon, Image, Text } from '../../../Components';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import OptionRow from './OptionRow';
import Share from 'react-native-share';
import { WEB_LINK } from '../../../configs';
import { CommonActions } from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import { RectButton } from 'react-native-gesture-handler';

const More = (props) => {
    const { t, i18n } = useTranslation();
    const { token, version, user, rtl, company } = useSelector(state => ({
        token: state.auth.token,
        version: state.network.version,
        user: state.auth.user,
        rtl: state.lang.rtl,
        company: state.auth.company,
    }));

    useEffect(() => {
        console.log("USER:::: ", user);
        console.log("TOKEN::: ", token);
    }, []);

    const renderRequestVehicleBuy = () => {
        return (
            <RectButton underlayColor={"rgba(0,0,0,0.9)"} style={{
                alignSelf: "stretch", borderRadius: 20 + scale(5), paddingHorizontal: scale(5), marginTop: scale(8),
                paddingVertical: scale(4), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                backgroundColor: colors.statusBarPrimary, marginHorizontal: scale(20),
            }} onPress={() => {
                // if (!token) {
                //     props.navigation.navigate('LoginModal');
                //     return;
                // }
                props.navigation.navigate('VehicleRequestModal', { requestType: "SELL" });
                // props.navigation.navigate('WelcomeModal');
            }}>
                <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(10) }}>
                    <FastImage source={Images.carRequest} style={{ width: scaledWidth(7), height: scaledWidth(7) }} resizeMode="contain" />
                </View>

                <View style={{ flex: 1, paddingHorizontal: scale(15), justifyContent: "center" }}>
                    <Text size={7} color={"white"} style={{ lineHeight: lineScale(10) }}>{t('carSell')}</Text>
                </View>

                <Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={8} reverse style={{ paddingHorizontal: scale(10) }} />
            </RectButton>
        );
    }

    const share = () => {
        Share.open({
            title: '',
            message: rtl ? `اطلب سيارتك الفخمة بأفضل الاسعار من خلال تطبيق سيارتك غير` + '\n' + t('android') + '\n' + company.androidUrl + '\n' +
                t('ios') + '\n' + company.iosUrl
                : `Order your luxury car at the best prices through your car application` + '\n' + t('android') + '\n' + company.androidUrl + '\n' +
                t('ios') + '\n' + company.iosUrl,
            subject: 'Share Link',
        }).catch(error => {
            console.log("SHARE ERROR::: ", error);
        })
    }

    const renderSponsors = () => {
        if (company?.sponsors && company?.sponsors.length > 0) {
            let _sponsors = company.sponsors.map((item) => {
                return (
                    <FastImage key={item} source={{ uri: `${item}` }} style={{ flex: 1, margin: scale(8), height: scaledHeight(8) }} defaultSource={Images.logoDefaultSmall} resizeMode="contain" />
                );
            });
            return (
                <View style={{
                    alignSelf: "stretch", alignItems: "center", justifyContent: "center", backgroundColor: "rgba(46, 124, 190, 0.09)",
                    borderRadius: 15, paddingVertical: scale(8), paddingHorizontal: scale(10), marginVertical: scale(10),
                    flexDirection: "row", marginHorizontal: scale(20),
                }}>
                    {_sponsors}
                </View>
            );
        }
    }

    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>

            <Header titleBig={t('moreLong')} noBack notif />

            <View style={{ flexDirection: 'row', alignItems: "center", justifyContent: "space-between", paddingHorizontal: scale(20) }}>
                <View style={{ borderWidth: 3, borderColor: colors.buttonPrimary, alignItems: 'center', backgroundColor: "black", justifyContent: 'center', overflow: 'hidden', ...defaultStyles.circle(16) }}>
                    <View style={{ backgroundColor: "white", alignItems: 'center', justifyContent: 'center', ...defaultStyles.circle(13) }}>
                        <Image source={Images.profileGif} style={{ ...defaultStyles.circle(10) }} resizeMode="contain" />
                    </View>
                </View>
                <View style={{ flex: 1, paddingHorizontal: scale(8), justifyContent: 'center' }}>
                    {token ? <View style={{ alignSelf: 'stretch' }}>
                        <Text bold size={8} color={colors.textSecondary}>{user.name}</Text>
                        {user.countryCode && user.phone ? <Text size={7} color={"#AFAFAF"} style={{ lineHeight: lineScale(9) }}>{`+${user.countryCode} ${user.phone}`}</Text> : null}
                    </View> : <Button title={t('Login')} radius={20} size={7.5} color="white" backgroundColor={colors.buttonPrimary}
                        style={{ width: scaledWidth(40), paddingTop: scale(1), paddingBottom: scale(2) }} onPress={() => {
                            props.navigation.navigate('Login');
                        }} />}
                </View>
                <View style={{ alignItems: 'center', justifyContent: "space-between", flexDirection: 'row' }}>
                    {token ? <TouchableOpacity activeOpacity={0.8} onPress={() => {
                        props.navigation.navigate("Profile");
                    }}
                        style={{ backgroundColor: colors.whiteOpacity, alignItems: 'center', justifyContent: "center", ...defaultStyles.circle(9) }}>
                        <Icon name="edit-3" type="Feather" color="white" size={8} />
                    </TouchableOpacity> : null}
                    {/* <View style={{ marginHorizontal: scale(4) }} />
                    <TouchableOpacity activeOpacity={0.8} onPress={() => {
                        props.navigation.navigate("Settings");
                    }}
                        style={{ backgroundColor: colors.whiteOpacity, alignItems: 'center', justifyContent: "center", ...defaultStyles.circle(9) }}>
                        <Icon name="settings" type="Feather" color="white" size={8} />
                    </TouchableOpacity> */}
                </View>
            </View>

            <View style={{ flex: 1, marginTop: scale(14), backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20, }}>
                <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}
                    contentContainerStyle={{ paddingTop: scale(3) }}>
                    {token ? renderRequestVehicleBuy() : null}
                    {token ? <OptionRow image={Images.track} text={t('trackOffers')} onPress={() => props.navigation.navigate('TrackedOffers')} /> : null}
                    {token ? <OptionRow image={Images.location} text={t('addresses')} onPress={() => props.navigation.navigate('AddressesList')} /> : null}
                    <OptionRow image={Images.settings} text={t('Settings')} small onPress={() => props.navigation.navigate('Settings')} />
                    <View style={{ alignSelf: "stretch", borderTopColor: "#E9E9E9", borderTopWidth: 1, marginTop: scale(10), marginHorizontal: scale(20) }} />
                    <Text bold size={8} style={{ paddingHorizontal: scale(20) }}>{t('aboutSyartak')}</Text>

                    <OptionRow image={Images.services} text={t('ourService')} big onPress={() => {
                        props.navigation.navigate('OurServices')
                        // props.navigation.dispatch(
                        //     CommonActions.reset({
                        //         index: 0,  // Reset the stack to the first screen of Stack B
                        //         routes: [
                        //             { name: 'Terms' }, // Navigate to Stack B
                        //             // { name: "OurServices" }
                        //         ],
                        //     })
                        // );
                    }} />
                    <OptionRow image={Images.branches} text={t('Our branches')} onPress={() => props.navigation.navigate('Branches')} />
                    <OptionRow image={Images.info} text={t('whoAreWe')} small onPress={() => {
                        Linking.openURL(`${WEB_LINK}/${rtl ? 'ar' : 'en'}/about-us`);
                    }} />

                    <View style={{ alignSelf: "stretch", borderTopColor: "#E9E9E9", borderTopWidth: 1, marginTop: scale(10), marginHorizontal: scale(20) }} />
                    <Text bold size={8} style={{ paddingHorizontal: scale(20) }}>{t('supportAndHelp')}</Text>

                    <OptionRow image={Images.terms} text={t('terms and conditions')} onPress={() => {
                        // props.navigation.navigate('Terms');
                        Linking.openURL(`${WEB_LINK}/${rtl ? "ar" : "en"}/terms-and-conditions`);
                    }} />
                    <OptionRow image={Images.privacy} text={t('Privacy policy')} onPress={() => {
                        // props.navigation.navigate('Privacy');
                        Linking.openURL(`${WEB_LINK}/${rtl ? "ar" : "en"}/privacy-policy`);
                    }} />
                    <OptionRow image={Images.faq} text={t('commonQuestions')} onPress={() => props.navigation.navigate('FAQ')} />
                    <OptionRow image={Images.contact} text={t('contactUs')} onPress={() => props.navigation.navigate('ContactUs')} />
                    <OptionRow image={Images.share} text={t('shareApp')} share small onPress={() => {
                        share();
                    }} />

                    {!token ? null : <>
                        <View style={{ alignSelf: "stretch", borderTopColor: "#E9E9E9", borderTopWidth: 1, marginTop: scale(10), marginHorizontal: scale(20) }} />
                        <OptionRow image={Images.logout} text={t('sign out')} logout onPress={() => { props.navigation.navigate('LogoutModal') }} />
                        <View style={{ alignSelf: "stretch", borderTopColor: "#E9E9E9", borderTopWidth: 1, marginTop: scale(10), marginHorizontal: scale(20) }} />
                    </>}

                    {/* <View style={{
                        alignSelf: "stretch", alignItems: "center", justifyContent: "space-between", backgroundColor: "rgba(46, 124, 190, 0.09)",
                        borderRadius: 15, paddingVertical: scale(10), paddingHorizontal: scale(15), marginVertical: scale(10), flexDirection: "row", marginHorizontal: scale(20),
                    }}>
                        <Image source={Images.sbc} width={30} height={8} resizeMode="contain" />
                        <Image source={Images.vat} width={20} height={8} resizeMode="contain" />
                        <Image source={Images.mci} width={30} height={8} resizeMode="contain" />
                    </View> */}

                    {renderSponsors()}

                    <View style={{
                        alignSelf: "stretch", borderTopLeftRadius: 15, borderTopRightRadius: 15, backgroundColor: "#F1F1F1",
                        paddingHorizontal: scale(10), paddingVertical: scale(10),
                    }}>
                        {company?.appVerifyText ? <Text size={6.5} style={{ textAlignVertical: "center", textAlign: "center" }}>{company.appVerifyText}</Text> : null}
                        <Text size={6.5} style={{ textAlignVertical: "center", textAlign: "center" }} color="#7D7D7D">{version}</Text>
                    </View>
                </ScrollView>
            </View>
        </View>
    );
}

export default More;