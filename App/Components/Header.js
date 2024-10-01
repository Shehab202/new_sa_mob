import React from "react";
import { View, TouchableOpacity } from 'react-native';
import { useSelector } from "react-redux";
import Images from "../Assets/Images";
import { Text, Image } from '../Components';
import colors from "../Utils/colors";
import defaultStyles from "../Utils/defaultStyles";
import { scale, scaledHeight, scaledWidth } from "../Utils/responsiveUtils";
import Icon from "./Icon";

const Header = (props) => {
    const { rtl } = useSelector(state => state.lang);
    const { titleBig, imgBig, title, noBack, search, notif, navigation, fixed } = props;

    const renderRight = () => {
        return (
            <View style={{ alignItems: 'center', flexDirection: fixed ? rtl ? 'row' : 'row-reverse' : 'row', flex: imgBig ? 0.5 : 0.3 }}>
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
            <View style={{ alignItems: 'center', flexDirection: fixed ? rtl ? 'row' : 'row-reverse' : 'row', flex: 0.3 }}>

            </View>
        );
    }

    return (
        <View style={{
            alignSelf: 'stretch', height: scaledHeight(8), backgroundColor: "black", flexDirection: fixed ? rtl ? 'row' : 'row-reverse' : 'row',
            alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: scale(20), ...defaultStyles.iosMargin()
        }}>
            {renderRight()}
            <View style={{ alignItems: 'center', justifyContent: 'center', flex: 0.4 }}>
                {title ? <Text size={8} bold color="white">{title}</Text> : null}
            </View>
            {renderLeft()}
        </View>
    );
}

export default Header;