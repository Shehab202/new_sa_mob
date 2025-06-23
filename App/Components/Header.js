import { useNavigation } from "@react-navigation/native";
import React from "react";
import { View, TouchableOpacity, Platform } from 'react-native';
import { useSelector } from "react-redux";
import Images from "../Assets/Images";
import { Text, Image } from '../Components';
import colors from "../Utils/colors";
import defaultStyles from "../Utils/defaultStyles";
import { lineScale, scale, scaledHeight, scaledWidth } from "../Utils/responsiveUtils";
import Icon from "./Icon";

const Header = (props) => {
    const { rtl, notifCount, token } = useSelector(state => ({
        rtl: state.lang.rtl,
        notifCount: state.socket.notifCount,
        token: state.auth.token,
    }));
    const navigation = useNavigation();
    const { titleBig, imgBig, title, noBack, search, notif, fixed, styledText, type } = props;

    const styleText = (text, type) => {
        let _styledText = "";
        if (type === 'CARS_FOR_SALE') {
            let index = text.indexOf(rtl ? "للبيع" : "sale");
            if (index === -1) return text;
            _styledText = text.substr(0, index + (rtl ? 5 : 4)) + "\n" + text.substr(index + (rtl ? 5 : 4));
            return _styledText;
        }
        else {
            let index = text.indexOf(rtl ? "للإستيراد" : "import");
            if (index === -1) return text;
            _styledText = text.substr(0, index + (rtl ? 9 : 6)) + "\n" + text.substr(index + (rtl ? 9 : 6));
            return _styledText;
        }
    }

    const renderRight = () => {
        return (
            <View style={{ alignItems: 'center', flexDirection: fixed ? rtl ? 'row' : 'row-reverse' : 'row', flex: imgBig || titleBig ? 0.5 : 0.2 }}>
                {titleBig ? <Text size={8.5} bold color="white">{titleBig}</Text> : null}
                {imgBig ? <Image source={Images.logoWithTextImg} width={45} height={7} /> : null}
                {noBack ? null : <TouchableOpacity activeOpacity={0.8} style={{
                    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primaryOpacity,
                    width: scaledWidth(10), height: scaledWidth(10), borderRadius: scaledWidth(10) / 2
                }} onPress={() => {
                    if (props.overrideBack) {
                        props.overrideBack();
                    }
                    else {
                        navigation.pop();
                    }
                }}>
                    <Icon name="arrowright" type="AntDesign" color="white" size={9} reverse />
                </TouchableOpacity>}
            </View>
        );
    }

    const renderLeft = () => {
        return (
            <View style={{ alignItems: 'center', flexDirection: fixed ? rtl ? 'row-reverse' : 'row' : 'row-reverse', flex: 0.2 }}>
                {notif && token ? <TouchableOpacity activeOpacity={0.8} style={{
                    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primaryOpacity,
                    width: scaledWidth(10), height: scaledWidth(10), borderRadius: scaledWidth(10) / 2,
                }} onPress={() => {
                    navigation.navigate('Notifications');
                }}>
                    <Image source={Images.bell} equalSize={5} resizeMode="contain" />
                    {notifCount ? <View style={{
                        alignItems: 'center', justifyContent: 'center', backgroundColor: colors.textSecondary,
                        position: 'absolute', top: 5, left: 5, ...defaultStyles.circle(3.5), zIndex: 201
                    }}>
                        <Text color="white" size={4.5} bold style={Platform.OS === 'ios' ? { } : { lineHeight: lineScale(6.5) }}>{notifCount > 9 ? `9+` : notifCount}</Text>
                    </View> : null}
                </TouchableOpacity> : null}
                {notif && search && token ? <View style={{ marginHorizontal: scale(4) }} /> : null}
                {search ? <TouchableOpacity activeOpacity={0.8} style={{
                    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primaryOpacity,
                    width: scaledWidth(10), height: scaledWidth(10), borderRadius: scaledWidth(10) / 2,
                }} onPress={() => {
                    navigation.navigate('Search');
                }}>
                    <Icon name="search1" type="AntDesign" color="white" size={9} reverse />
                </TouchableOpacity> : null}
            </View>
        );
    }

    return (
        <View style={{
            alignSelf: 'stretch', height: scaledHeight(8), backgroundColor: "black", flexDirection: fixed ? rtl ? 'row' : 'row-reverse' : 'row',
            alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: scale(20), ...defaultStyles.iosMargin()
        }}>
            {renderRight()}
            <View style={{ alignItems: 'center', justifyContent: 'center', flex: 0.6 }}>
                {title ? <Text size={8} bold color="white" style={{ textAlign: "center" }}>{styledText ? styleText(title, type) : title}</Text> : null}
            </View>
            {renderLeft()}
        </View>
    );
}

export default Header;