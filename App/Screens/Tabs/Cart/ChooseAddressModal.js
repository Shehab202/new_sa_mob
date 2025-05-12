import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Platform, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import Images from "../../../Assets/Images";
import { Text, Image, Icon, Button } from '../../../Components';
import colors from "../../../Utils/colors";
import defaultStyles from "../../../Utils/defaultStyles";
import { lineScale, scale, scaledHeight } from "../../../Utils/responsiveUtils";
import { StackActions } from '@react-navigation/native';
import Row from "../../AddressesList/Row";
import { useSelector } from "react-redux";

const ChooseAddressModal = (props) => {
    const { t, i18n } = useTranslation();
    const { chosenAddress } = props.route.params ?? {};
    const { addresses, rtl } = useSelector(state => ({
        addresses: state.address.addresses,
        rtl: state.lang.rtl,
    }))
    // const [data, setData] = useState(addresses.length > 0 ? addresses : []);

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
                        <Text bold size={8} style={{ textAlign: 'center', alignSelf: "center", lineHeight: lineScale(10) }}>{t('chooseAddress')}</Text>

                        <FlatList showsVerticalScrollIndicator={false} style={{ maxHeight: scaledHeight(40), alignSelf: "stretch" }}
                            contentContainerStyle={{ paddingTop: scale(10), paddingBottom: scale(10) }} keyExtractor={item => item.id}
                            renderItem={({ item, index }) => (
                                <Row item={item} fromModal chosenAddress={(address) => {
                                    chosenAddress(address);
                                    props.navigation.pop();
                                }} />
                            )} data={addresses.length > 0 ? addresses : []} removeClippedSubviews={false}
                            // ListEmptyComponent={<View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "center" }}><Text color={"#636270"} size={6}>{t('noResultsFound')}</Text></View>}
                            ItemSeparatorComponent={<View style={{ marginVertical: scale(4) }} />}
                            ListFooterComponent={
                                <TouchableOpacity activeOpacity={0.8} style={{
                                    marginHorizontal: scale(20), borderWidth: 1, borderColor: "#ECECEC", flexDirection: 'row', marginTop: scale(8),
                                    paddingHorizontal: scale(10), paddingTop: scale(8), paddingBottom: scale(10), borderRadius: 10, alignItems: "center"
                                }} onPress={() => {
                                    if (Platform.OS === 'ios') {
                                        props.navigation.pop();
                                        props.navigation.navigate('AddAddress');
                                    }
                                    else {
                                        props.navigation.navigate('AddAddress');
                                    }
                                }}>
                                    <Image source={Images.bullsEyeGif} equalSize={7} resizeMode="contain" />
                                    <View style={{ flex: 1, paddingHorizontal: scale(10) }}>
                                        <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('currentLocation')}</Text>
                                        <Text size={6.5} color={colors.textFourth} style={{ lineHeight: lineScale(8.5) }}>{t('currentLocationSpecify')}</Text>
                                    </View>
                                    <Icon name="arrow-left" type="MaterialIcons" color={colors.highlight} size={12} reverse style={{ paddingHorizontal: scale(5) }} />
                                </TouchableOpacity>
                            } />

                        <TouchableOpacity activeOpacity={0.8} style={{}}></TouchableOpacity>
                    </View>

                    <View style={{
                        alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                        shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                        shadowColor: '#000000',
                        shadowRadius: 10,
                        shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                    }}>
                        <Button radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                            style={{
                                alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0,
                                marginHorizontal: scale(20), marginVertical: scale(12), flexDirection: 'row', alignItems: "center"
                            }} onPress={() => {
                                if (Platform.OS === 'ios') {
                                    props.navigation.pop();
                                    props.navigation.navigate('AddAddress');
                                }
                                else {
                                    props.navigation.navigate('AddAddress');
                                }
                            }}>
                            <Icon name="plus" type="Entypo" color="white" size={11} style={{ marginTop: scale(4) }} />
                            <Text size={8} color="white" style={{ marginHorizontal: scale(2) }}>{t('Add a new address')}</Text>
                        </Button>
                    </View>
                </View>
            </View>

        </View>
    );
}

export default ChooseAddressModal;