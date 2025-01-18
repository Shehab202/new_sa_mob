import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Linking, Platform, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { useSelector } from "react-redux";
import Images from "../../Assets/Images";
import { Text, Image, Icon, Button } from '../../Components';
import colors from "../../Utils/colors";
import defaultStyles from "../../Utils/defaultStyles";
import { lineScale, scale } from "../../Utils/responsiveUtils";

const HomeContactModal = (props) => {
    const { t, i18n } = useTranslation();
    const { company } = useSelector(state => ({
        company: state.auth.company,
    }));

    useEffect(() => {
        // console.log("COMPANY::::: ", company);
    }, []);

    return (
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.7)" }}>
            <TouchableWithoutFeedback style={{ flex: 1 }} onPress={() => {
                props.navigation.pop();
            }}>
                <View style={{ flex: 1 }} />
            </TouchableWithoutFeedback>

            <View style={{ justifyContent: "flex-end" }}>

                <View style={{ alignSelf: 'stretch', alignItems: "center", paddingVertical: scale(8) }} />

                <TouchableOpacity style={{
                    alignSelf: 'center', alignItems: 'center', justifyContent: 'center', position: 'absolute',
                    top: 0, backgroundColor: "#EDEDED", elevation: 2, zIndex: 401, ...defaultStyles.circle(9),
                }} activeOpacity={0.8} onPress={() => {
                    props.navigation.pop();
                }}>
                    <Icon name="close" type="Ionicons" color={"#919BA9"} size={11} />
                </TouchableOpacity>
                <View style={{
                    backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20,
                    paddingTop: scale(15), ...defaultStyles.iosBottomMargin()
                }}>
                    <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', paddingBottom: scale(14), paddingTop: scale(10) }}>
                        <Text bold size={8} style={{ lineHeight: lineScale(10), textAlign: 'center' }}>{t('contactWith')}</Text>
                        <TouchableOpacity activeOpacity={0.8} style={{
                            alignSelf: "stretch", borderRadius: 20 + scale(5), paddingHorizontal: scale(5), marginTop: scale(10),
                            paddingVertical: scale(4), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                            backgroundColor: "#EDEDED", marginHorizontal: scale(20)
                        }} onPress={() => {
                            if (company.contactUs && company.contactUs.whatsapp) {
                                Linking.openURL(`whatsapp://send?phone=${company.contactUs.whatsapp}`);
                            }
                        }}>
                            <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(11) }}>
                                <Image source={Images.whatsGif} equalSize={8} resizeMode="contain" />
                            </View>

                            <View style={{ flex: 1, paddingHorizontal: scale(10), justifyContent: "center" }}>
                                <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('whats')}</Text>
                            </View>

                            <Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={8} reverse style={{ paddingHorizontal: scale(10) }} />
                        </TouchableOpacity>

                        <TouchableOpacity activeOpacity={0.8} style={{
                            alignSelf: "stretch", borderRadius: 20 + scale(5), paddingHorizontal: scale(5), marginTop: scale(10),
                            paddingVertical: scale(4), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                            backgroundColor: "#EDEDED", marginHorizontal: scale(20)
                        }} onPress={() => {
                            Linking.openURL(`tel:${company.contactUs.landlinePhone}`);
                        }}>
                            <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(11) }}>
                                <Image source={Images.callGif} equalSize={8} resizeMode="contain" />
                            </View>

                            <View style={{ flex: 1, paddingHorizontal: scale(10), justifyContent: "center" }}>
                                <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('call')}</Text>
                            </View>

                            <Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={8} reverse style={{ paddingHorizontal: scale(10) }} />
                        </TouchableOpacity>

                    </View>
                </View>
            </View>

        </View>
    );
}

export default HomeContactModal;