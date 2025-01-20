import React from "react";
import { useTranslation } from "react-i18next";
import { Platform, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import Images from "../../../Assets/Images";
import { Text, Image, Icon, Button } from '../../../Components';
import colors from "../../../Utils/colors";
import defaultStyles from "../../../Utils/defaultStyles";
import { lineScale, scale } from "../../../Utils/responsiveUtils";

const DeleteCartModal = (props) => {
    const { t, i18n } = useTranslation();
    const { confirm } = props.route.params ?? {}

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
                    paddingTop: scale(25)
                }}>
                    <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', paddingBottom: scale(14) }}>
                        <Image source={Images.infoGif} equalSize={24} resizeMode="contain" />
                        <Text size={8} bold style={{ paddingTop: scale(6), paddingHorizontal: scale(20), lineHeight: lineScale(10), textAlign: 'center' }}>{t('sureDeleteCart')}</Text>
                    </View>

                    <View style={{
                        alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                        shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                        shadowColor: '#000000',
                        shadowRadius: 10,
                        shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                    }}>
                        <Button title={t('confirm')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                            style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }} onPress={() => {
                                if (confirm) {
                                    confirm();
                                    props.navigation.pop();
                                    return;
                                }
                            }} />
                    </View>
                </View>
            </View>

        </View>
    );
}

export default DeleteCartModal;