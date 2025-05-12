import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Linking, Platform, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { useSelector } from "react-redux";
import Images from "../../Assets/Images";
import { Text, Image, Icon, Button } from '../../Components';
import colors from "../../Utils/colors";
import defaultStyles from "../../Utils/defaultStyles";
import { lineScale, scale, scaledHeight } from "../../Utils/responsiveUtils";

const InstallmentModal = (props) => {
    const { t, i18n } = useTranslation();
    const { company, installmentMethods } = useSelector((state) => ({
        company: state.auth.company,
        installmentMethods: state.auth.installmentMethods,
    }));

    const [currentMethod, setCurrentMethod] = useState(installmentMethods.length > 0 ? installmentMethods[0] : {});

    const renderRow = (item) => {
        return (
            <TouchableOpacity activeOpacity={0.8} onPress={() => {
                setCurrentMethod(item);
            }} style={{
                borderRadius: 15, paddingHorizontal: scale(8), paddingVertical: scale(6), borderWidth: 1, height: scaledHeight(10.5),
                borderColor: currentMethod.id === item.id ? colors.textSecondary : "#ECECEC", alignItems: 'center'
            }}>
                <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                    <Image source={{ uri: item.image }} width={25} height={6} resizeMode="contain" />
                </View>
                <Text size={7} style={{ lineHeight: lineScale(9), paddingTop: scale(2) }}>{item.name}</Text>
            </TouchableOpacity>
        );
    }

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
                    paddingTop: scale(20), ...defaultStyles.iosBottomMargin()
                }}>
                    <View style={{ alignSelf: 'stretch', justifyContent: 'center', paddingBottom: scale(8), paddingHorizontal: scale(20) }}>
                        <Text size={8.5} bold style={{ textAlign: 'center' }}>{t('installmentServiceTitle')}</Text>
                        <Text size={7} color="#636270" style={{ lineHeight: lineScale(10), paddingTop: scale(4) }}>{company.installment}</Text>
                        <Text size={7.5} bold style={{ lineHeight: lineScale(9.5), paddingTop: scale(4) }}>{t('installmentWith')}</Text>
                    </View>
                    <View style={{ alignSelf: 'stretch', marginBottom: scale(6), height: scaledHeight(11) }}>
                        <FlatList data={installmentMethods} showsHorizontalScrollIndicator={false} horizontal={true} keyExtractor={(item) => item.id}
                            contentContainerStyle={{ paddingHorizontal: scale(20) }} style={{ flex: 1 }} renderItem={({ item }) => renderRow(item)}
                            ItemSeparatorComponent={<View style={{ marginHorizontal: scale(4) }} />} removeClippedSubviews={false} />
                    </View>
                    <View style={{ alignSelf: 'stretch', paddingHorizontal: scale(20) }}>
                        {currentMethod.description ? <Text size={6.5} color="#636270" style={{ lineHeight: lineScale(9) }}>{currentMethod.description}</Text> : null}
                    </View>

                    <View style={{ marginHorizontal: scale(20), marginTop: scale(10), borderTopColor: "#E9E9E9", borderTopWidth: 1 }} />

                    <View style={{ marginHorizontal: scale(20), marginTop: scale(12) }}>
                        <Text size={7} style={{ lineHeight: lineScale(10) }}>{t('contactUsWith')}</Text>
                    </View>

                    <View style={{ alignSelf: 'stretch', alignItems: 'center', paddingBottom: scale(8), marginHorizontal: scale(20), flexDirection: 'row', marginTop: scale(10) }}>
                        <View style={{ flex: 1 }}>
                            <TouchableOpacity activeOpacity={0.8} style={{
                                alignSelf: "stretch", borderRadius: 20 + scale(5), paddingHorizontal: scale(5),
                                paddingVertical: scale(4), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                                backgroundColor: "#EDEDED",
                            }} onPress={() => {
                                if (company.contactUs && company.contactUs.whatsapp) {
                                    Linking.openURL(`whatsapp://send?phone=${company.contactUs.whatsapp}`);
                                }
                            }}>
                                <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(11) }}>
                                    <Image source={Images.whatsGif} equalSize={8} resizeMode="contain" />
                                </View>

                                <View style={{ flex: 1, justifyContent: "center", paddingStart: scale(8) }}>
                                    <Text size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('whats')}</Text>
                                </View>

                                <Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={8} reverse style={{ paddingHorizontal: scale(10) }} />
                            </TouchableOpacity>
                        </View>

                        <View style={{ marginHorizontal: scale(6) }} />

                        <View style={{ flex: 1 }}>
                            <TouchableOpacity activeOpacity={0.8} style={{
                                alignSelf: "stretch", borderRadius: 20 + scale(5), paddingHorizontal: scale(5),
                                paddingVertical: scale(4), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                                backgroundColor: "#EDEDED",
                            }} onPress={() => {
                                Linking.openURL(`tel:${company.contactUs.landlinePhone}`);
                            }}>
                                <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(11) }}>
                                    <Image source={Images.callGif} equalSize={8} resizeMode="contain" />
                                </View>

                                <View style={{ flex: 1, justifyContent: "center", paddingStart: scale(8) }}>
                                    <Text size={6.5} style={{ lineHeight: lineScale(8.5) }}>{t('call')}</Text>
                                </View>

                                <Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={8} reverse style={{ paddingHorizontal: scale(10) }} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>

        </View>
    );
}

export default InstallmentModal;