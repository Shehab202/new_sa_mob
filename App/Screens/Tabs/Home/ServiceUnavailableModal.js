import React from "react";
import { useTranslation } from "react-i18next";
import { Platform, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import Images from "../../../Assets/Images";
import { Text, Image, Icon, Button } from '../../../Components';
import { logoutFn } from "../../../Redux/auth";
import colors from "../../../Utils/colors";
import defaultStyles from "../../../Utils/defaultStyles";
import { scale } from "../../../Utils/responsiveUtils";

const ServiceUnavailableModal = (props) => {
    const { t, i18n } = useTranslation();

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
                    paddingTop: scale(25), ...defaultStyles.iosBottomMargin()
                }}>
                    <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', paddingBottom: scale(14), paddingTop: scale(10) }}>
                        <Image source={Images.logoGif} equalSize={25} resizeMode="contain" />
                        <Text size={8} bold style={{ paddingTop: scale(6), textAlign: 'center' }}>{t('serviceUnavailable')}</Text>
                        <Text size={7} color="#636270" style={{ textAlign: 'center', marginHorizontal: scale(10) }}>{t('followUsAndWeWillNotify')}</Text>
                    </View>
                </View>
            </View>

        </View>
    );
}

export default ServiceUnavailableModal;