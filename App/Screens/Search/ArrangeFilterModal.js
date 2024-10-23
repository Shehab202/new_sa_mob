import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Platform, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import Images from "../../Assets/Images";
import { Text, Image, Icon, Button } from '../../Components';
import colors from "../../Utils/colors";
import defaultStyles from "../../Utils/defaultStyles";
import { lineScale, scale } from "../../Utils/responsiveUtils";

const ArrangeFilterModal = (props) => {
    const { t, i18n } = useTranslation();
    const { arrange } = props.route.params || {};
    const [types, setTypes] = useState([
        { name: t('all1'), id: 1, value: "" },
        { name: t('recently arrived'), id: 2, value: "lastProducts" },
        { name: t('From the least price'), id: 3, value: "sortByPriceExchange", sort: 1 },
        { name: t('From the highest price'), id: 4, value: "sortByPriceExchange", sort: -1 },
    ]);
    const [type, setType] = useState(arrange);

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
                    <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', paddingBottom: scale(14), paddingTop: scale(4) }}>
                        <Text bold size={8} style={{ textAlign: 'center', alignSelf: "center", lineHeight: lineScale(10) }}>{t('Arrangement')}</Text>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => {
                            setType(types[0]);
                        }} style={{
                            alignSelf: 'stretch', alignItems: 'center', flexDirection: 'row', borderWidth: 1, borderColor: "#E6E9EA", borderRadius: 10,
                            paddingHorizontal: scale(10), paddingVertical: scale(10), marginHorizontal: scale(20), justifyContent: "space-between", marginTop: scale(8)
                        }}>
                            <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{types[0].name}</Text>
                            <View style={{
                                alignItems: 'center', justifyContent: "center", borderWidth: 1, borderColor: type.id === types[0].id ? colors.textSecondary : "#CECECE",
                                ...defaultStyles.circle(4.8)
                            }}>
                                {type.id === types[0].id ? <View style={{ backgroundColor: colors.textSecondary, ...defaultStyles.circle(3.2) }} /> : null}
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity activeOpacity={0.8} onPress={() => {
                            setType(types[1]);
                        }} style={{
                            alignSelf: 'stretch', alignItems: 'center', flexDirection: 'row', borderWidth: 1, borderColor: "#E6E9EA", borderRadius: 10,
                            paddingHorizontal: scale(10), paddingVertical: scale(10), marginHorizontal: scale(20), justifyContent: "space-between", marginTop: scale(8)
                        }}>
                            <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{types[1].name}</Text>
                            <View style={{
                                alignItems: 'center', justifyContent: "center", borderWidth: 1, borderColor: type.id === types[1].id ? colors.textSecondary : "#CECECE",
                                ...defaultStyles.circle(4.8)
                            }}>
                                {type.id === types[1].id ? <View style={{ backgroundColor: colors.textSecondary, ...defaultStyles.circle(3.2) }} /> : null}
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity activeOpacity={0.8} onPress={() => {
                            setType(types[2]);
                        }} style={{
                            alignSelf: 'stretch', alignItems: 'center', flexDirection: 'row', borderWidth: 1, borderColor: "#E6E9EA", borderRadius: 10,
                            paddingHorizontal: scale(10), paddingVertical: scale(10), marginHorizontal: scale(20), justifyContent: "space-between", marginTop: scale(8)
                        }}>
                            <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{types[2].name}</Text>
                            <View style={{
                                alignItems: 'center', justifyContent: "center", borderWidth: 1, borderColor: type.id === types[2].id ? colors.textSecondary : "#CECECE",
                                ...defaultStyles.circle(4.8)
                            }}>
                                {type.id === types[2].id ? <View style={{ backgroundColor: colors.textSecondary, ...defaultStyles.circle(3.2) }} /> : null}
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity activeOpacity={0.8} onPress={() => {
                            setType(types[3]);
                        }} style={{
                            alignSelf: 'stretch', alignItems: 'center', flexDirection: 'row', borderWidth: 1, borderColor: "#E6E9EA", borderRadius: 10,
                            paddingHorizontal: scale(10), paddingVertical: scale(10), marginHorizontal: scale(20), justifyContent: "space-between", marginTop: scale(8)
                        }}>
                            <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{types[3].name}</Text>
                            <View style={{
                                alignItems: 'center', justifyContent: "center", borderWidth: 1, borderColor: type.id === types[3].id ? colors.textSecondary : "#CECECE",
                                ...defaultStyles.circle(4.8)
                            }}>
                                {type.id === types[3].id ? <View style={{ backgroundColor: colors.textSecondary, ...defaultStyles.circle(3.2) }} /> : null}
                            </View>
                        </TouchableOpacity>
                    </View>

                    <View style={{
                        alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                        shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                        shadowColor: '#000000',
                        shadowRadius: 10,
                        shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                    }}>
                        <Button title={t('apply')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                            style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }} onPress={() => {
                                props.route.params.onApply(type);
                                props.navigation.pop();
                            }} />
                    </View>
                </View>
            </View>

        </View>
    );
}

export default ArrangeFilterModal;