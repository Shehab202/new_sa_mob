import React from "react";
import { useTranslation } from "react-i18next";
import { Platform, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import Images from "../../../Assets/Images";
import { Text, Image, Icon, Button } from '../../../Components';
import { logoutFn } from "../../../Redux/auth";
import colors from "../../../Utils/colors";
import defaultStyles from "../../../Utils/defaultStyles";
import { lineScale, scale } from "../../../Utils/responsiveUtils";

const WelcomeModal = (props) => {
    const { t, i18n } = useTranslation();

    return (
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.7)" }}>
            <TouchableWithoutFeedback style={{ flex: 1 }} onPress={() => {
                props.navigation.pop();
            }}>
                <View style={{ flex: 1, justifyContent: "center", alignItems: 'center' }}>
                    <TouchableOpacity activeOpacity={1} style={{
                        backgroundColor: "white", borderRadius: 20,
                        marginHorizontal: scale(25), alignSelf: "stretch", paddingBottom: scale(20)
                    }}>
                        <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' }}>
                            <Image source={Images.welcomeGif} equalSize={50} resizeMode="contain" />
                            <Text size={9} bold style={{ marginTop: -scale(20), textAlign: 'center' }}>{t('registrationSuccess')}</Text>
                            <Text size={8} color="#636270" style={{ textAlign: 'center', lineHeight: lineScale(11) }}>{t('registerMsg')}</Text>
                            <TouchableOpacity style={{
                                flexDirection: 'row', alignItems: 'center', borderRadius: 20, paddingHorizontal: scale(20), backgroundColor: colors.buttonPrimary,
                                paddingTop: scale(10), paddingBottom: scale(6), marginTop: scale(8)
                            }} activeOpacity={0.8} onPress={() => {
                                props.navigation.pop();
                            }}>
                                <Text color="white" size={8} style={{ lineHeight: lineScale(10) }}>{t('browseApp')}</Text>
                                <View style={{ marginHorizontal: scale(4) }} />
                                <Icon color="white" size={10} reverse name="arrowleft" type="AntDesign" />
                            </TouchableOpacity>
                        </View>
                    </TouchableOpacity>
                </View>
            </TouchableWithoutFeedback>
        </View>
    );
}

export default WelcomeModal;