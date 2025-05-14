import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, Linking } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import MapBranch from './MapBranch';

const Row = props => {
    const { t, i18n } = useTranslation();
    const { rtl, company } = useSelector((state) => ({
        rtl: state.lang.rtl,
        company: state.auth.company,
    }));
    const { item, pressed, activeId } = props;
    const [active, setActive] = useState(activeId === item.id);

    const renderAnswer = () => {
        if (!active) {
            return;
        }
        return (
            <View style={{
                borderColor: "#DEDEDF", borderWidth: 1, alignSelf: "stretch", paddingHorizontal: scale(8),
                backgroundColor: "white", paddingVertical: scale(8), borderBottomLeftRadius: 20, borderBottomRightRadius: 20
            }}>
                {props.itemIsFocused ? <View style={{ borderRadius: 10, borderWidth: 1, borderColor: "#E8E8E8", height: scaledHeight(25), overflow: "hidden" }}>
                    <MapBranch lat={item.lat} long={item.long} />
                </View> : null}

                <View style={{ alignSelf: 'stretch', marginTop: scale(8) }}>
                    {item.landlinePhone ? <TouchableOpacity activeOpacity={0.8} onPress={() => { }} style={{ alignSelf: 'stretch', alignItems: 'center', flexDirection: 'row' }}>
                        <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: "black", ...defaultStyles.circle(8) }}>
                            <Icon name="phone-android" type="MaterialIcons" color="white" size={8} />
                        </View>
                        <Text size={7} style={{ lineHeight: lineScale(Platform.OS === 'ios' ? 10 : 11), paddingHorizontal: scale(6) }}>{item.landlinePhone}</Text>
                    </TouchableOpacity> : null}

                    {item.phone ? <TouchableOpacity activeOpacity={0.8} onPress={() => { }} style={{ alignSelf: 'stretch', alignItems: 'center', flexDirection: 'row', marginTop: scale(8) }}>
                        <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: "black", ...defaultStyles.circle(8) }}>
                            <Icon name="phone-android" type="MaterialIcons" color="white" size={8} />
                        </View>
                        <Text size={7} style={{ lineHeight: lineScale(Platform.OS === 'ios' ? 10 : 11), paddingHorizontal: scale(6) }}>{item.phone}</Text>
                    </TouchableOpacity> : null}

                    {item.phone2 ? <TouchableOpacity activeOpacity={0.8} onPress={() => { }} style={{ alignSelf: 'stretch', alignItems: 'center', flexDirection: 'row', marginTop: scale(8) }}>
                        <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: "black", ...defaultStyles.circle(8) }}>
                            <Icon name="phone-android" type="MaterialIcons" color="white" size={8} />
                        </View>
                        <Text size={7} style={{ lineHeight: lineScale(Platform.OS === 'ios' ? 10 : 11), paddingHorizontal: scale(6) }}>{item.phone2}</Text>
                    </TouchableOpacity> : null}

                    {item.address ? <TouchableOpacity activeOpacity={0.8} onPress={() => { }} style={{ alignSelf: 'stretch', flexDirection: 'row', marginTop: scale(8) }}>
                        <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: "black", ...defaultStyles.circle(8) }}>
                            <Icon name="location" type="EvilIcons" color="white" size={10} />
                        </View>
                        <View style={{ flex: 1, paddingTop: scale(2) }}>
                            <Text size={7} style={{ lineHeight: lineScale(Platform.OS === 'ios' ? 9 : 10), paddingHorizontal: scale(6) }}>{item.address}</Text>
                        </View>
                    </TouchableOpacity> : null}

                    <TouchableOpacity activeOpacity={0.8} style={{
                        alignSelf: "stretch", borderRadius: 20 + scale(5), paddingHorizontal: scale(5), marginTop: scale(8),
                        paddingVertical: scale(4), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                        backgroundColor: "#EDEDED",
                    }} onPress={() => {
                        Linking.openURL(item.link)
                    }}>
                        <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(9.5) }}>
                            <Image source={Images.locGM} equalSize={6} resizeMode="contain" />
                        </View>

                        <View style={{ flex: 1, paddingHorizontal: scale(10), justifyContent: "center" }}>
                            <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('companyLocOnGoogleMaps')}</Text>
                        </View>

                        <Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={7} reverse style={{ paddingHorizontal: scale(10) }} />
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    useEffect(() => {
        setActive(activeId === item.id);
    }, [activeId]);

    return (
        <View style={{ marginHorizontal: scale(20), alignSelf: 'stretch' }}>
            <TouchableOpacity activeOpacity={0.8} onPress={() => {
                setActive(!active);
                pressed(active ? "" : item.id);
            }} style={{
                alignSelf: "stretch", borderWidth: active ? 0 : 1, borderColor: "#D4D4D4",
                paddingHorizontal: scale(15), paddingVertical: scale(12), flexDirection: 'row',
                alignItems: "center", backgroundColor: active ? "#ECECEC" : "white", justifyContent: "space-between",
                borderTopRightRadius: 20, borderTopLeftRadius: 20, borderBottomLeftRadius: active ? 0 : 20, borderBottomRightRadius: active ? 0 : 20
            }}>
                <View style={{ flex: 1, alignItems: 'center', flexDirection: 'row' }}>
                    <Image source={Images.mapPin} equalSize={7} resizeMode="contain" />
                    <Text bold size={7} style={{ lineHeight: lineScale(9), paddingHorizontal: scale(8) }}>{item.title}</Text>
                </View>
                <Icon name={active ? "keyboard-arrow-up" : "keyboard-arrow-down"} type="MaterialIcons" color={colors.textSecondary} size={11} />
            </TouchableOpacity>
            {renderAnswer()}
        </View>
    );
}

export default Row;