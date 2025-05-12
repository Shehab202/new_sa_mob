import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Platform, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import Images from "../../Assets/Images";
import { Text, Image, Icon, Button, RadioButton } from '../../Components';
import colors from "../../Utils/colors";
import defaultStyles from "../../Utils/defaultStyles";
import { lineScale, scale, scaledHeight, scaledWidth } from "../../Utils/responsiveUtils";
import { StackActions } from '@react-navigation/native';
import { useDispatch, useSelector } from "react-redux";
import { cdnImage, parseNum } from "../../Utils/HelperFunctions";
import FastImage from "react-native-fast-image";

const AddonsModal = (props) => {
    const { t, i18n } = useTranslation();
    const { fromCart, car, onConfirm, unavailable } = props.route.params || {};
    const { rtl, cartOptions } = useSelector(state => ({
        rtl: state.lang.rtl,
        cartOptions: state.cart.cartOptions,
    }));
    const [addedServices, setAddedServices] = useState(cartOptions.car === car.id ? cartOptions.addons ?? [] : []);
    const [servicesPrices, setServicesPrices] = useState(0);
    const dispatch = useDispatch();

    useEffect(() => {
        if (addedServices.length > 0 && cartOptions.car === car.id) {
            getInitialPriceWithAddons();
        }
    }, []);

    const getInitialPriceWithAddons = () => {
        let price = 0;
        addedServices.map(item => {
            let addon = car.addons.find(x => x.id === item);
            if (addon) {
                price = price + calculatePrice(addon.amount, addon.type);
            }
        });
        setServicesPrices(price);
    }

    const calculatePrice = (amount, type) => {
        if (type === 'PERCENTAGE') {
            return car.priceAfterOffer * amount / 100;
        }
        return amount;
    }

    const Row = (item) => {
        return (
            <TouchableOpacity key={`${item.id}`} activeOpacity={0.8} style={{
                alignSelf: 'stretch', alignItems: 'center', flexDirection: 'row', borderWidth: 1, borderColor: "#ECECEC", borderRadius: 10,
                paddingHorizontal: scale(10), paddingVertical: scale(8),
            }} onPress={() => {
                let _addons = [...addedServices];
                let index = _addons.findIndex(x => x === item.id);
                if (index === -1) {
                    _addons.push(item.id);
                    setServicesPrices(servicesPrices + calculatePrice(item.amount, item.type));
                }
                else {
                    _addons.splice(index, 1);
                    setServicesPrices(servicesPrices - calculatePrice(item.amount, item.type));
                }
                setAddedServices([..._addons]);
            }}>
                <RadioButton disabled active={addedServices.find(x => x === item.id)} borderRadius={7} borderColor={colors.textSecondary} inActiveBorderColor={"#808080"} size={5.5} innerSize={3.8} innerColor={colors.textSecondary} />
                <View style={{ paddingHorizontal: scale(6), flex: 1, justifyContent: 'center' }}>
                    <Text size={6.5} numberOfLines={2} style={{ lineHeight: lineScale(9) }}>{item.name}</Text>
                </View>
                <Text color={colors.textSecondary} size={7} bold style={{ lineHeight: lineScale(9.5) }}><Text color={colors.textSecondary} size={9.2} currency>{"SAR"}</Text>{` ${parseNum.format(parseInt(calculatePrice(item.amount, item.type)))}`}</Text>
            </TouchableOpacity>
        );
    }

    const lang = () => {
        return rtl ? "ar" : "en";
    }

    const renderIncExMessage = () => {
        if (car.include) {
            return (
                <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(Platform.OS === 'ios' ? 6 : 8), marginBottom: scale(4) }}>
                    {typeof car.include.name === 'object' ? rtl ? car.include.name.ar : car.include.name.en : car.include.name}
                </Text>
            );
        }
    }

    const renderVehicle = () => {
        return (
            <View style={{
                marginHorizontal: scale(20), paddingVertical: scale(5), flexDirection: 'row', alignItems: "center", borderBottomWidth: 1, borderColor: "#E9E9E9"
            }}>
                <FastImage source={{ uri: cdnImage(car.image, 80, scaledWidth(32)) }} resizeMode="cover"
                    style={{ borderRadius: 15, overflow: "hidden", width: scaledWidth(32), height: scaledWidth(25) }} />
                <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(10) }}>
                    <Text bold size={7} style={{ lineHeight: lineScale(10) }}>{typeof car.name === 'object' ? car.name[lang()] : car.name}</Text>
                    <Text size={6} color={colors.textTriary} style={{ lineHeight: lineScale(Platform.OS === 'ios' ? 6 : 8) }}>{`${t('adNo')}: ${car.advNumber}`}</Text>
                    <View style={{ marginTop: scale(4) }}>
                        <Text color={colors.textSecondary} size={7} bold style={{ lineHeight: lineScale(Platform.OS === 'ios' ? 7 : 8.5) }}><Text color={colors.textSecondary} size={8.2} currency>{"SAR"}</Text>{` ${parseNum.format(parseInt(car.hasOffer ? car.priceAfterOffer : car.priceExchange))}`}</Text>
                        {car.hasOffer ? <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(Platform.OS === 'ios' ? 6 : 8), textDecorationLine: 'line-through' }}><Text color={colors.textTriary} size={7.2} currency>{"SAR"}</Text>{` ${parseNum.format(parseInt(car.priceExchange))}`}</Text> : null}
                    </View>
                    {renderIncExMessage()}
                </View>
            </View>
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
                    paddingTop: scale(25)
                }}>
                    <View style={{ alignSelf: 'stretch', alignItems: 'center', paddingBottom: scale(14) }}>
                        {renderVehicle()}

                        <View style={{ alignSelf: 'stretch', borderBottomWidth: 1, maxHeight: scaledHeight(40), borderColor: "#E9E9E9", paddingTop: scale(5), marginHorizontal: scale(20) }}>
                            <Text size={7} bold>{t('addonsOptional')}</Text>
                            <FlatList contentContainerStyle={{ marginTop: scale(8), paddingBottom: scale(18) }} style={{ alignSelf: 'stretch' }} data={car.addons}
                                ItemSeparatorComponent={<View style={{ marginVertical: scale(4) }} />} showsVerticalScrollIndicator={false} keyExtractor={item => item.id}
                                renderItem={({ item }) => Row(item)} removeClippedSubviews={false} />
                        </View>

                        {servicesPrices > 0 ? <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', marginTop: scale(2) }}>
                            <Text size={7} bold>{t('totalWithAddons')}</Text>
                            <Text color={colors.textSecondary} size={9} bold style={{ lineHeight: lineScale(11.5) }}><Text color={colors.textSecondary} size={10.2} currency>{"SAR"}</Text>{` ${parseNum.format(parseInt(car.priceAfterOffer + servicesPrices))}`}</Text>
                        </View> : null}
                    </View>

                    {unavailable ? null : <View style={{
                        alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                        shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                        shadowColor: '#000000',
                        shadowRadius: 10,
                        shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                    }}>
                        <Button title={t('orderNow')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                            style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }} onPress={() => {
                                onConfirm(addedServices);
                            }} />
                    </View>}
                </View>
            </View>

        </View>
    );
}

export default AddonsModal;