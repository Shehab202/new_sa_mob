import React, { useState, useEffect, act } from 'react';
import { useTranslation } from 'react-i18next';
import { View, ScrollView, I18nManager, FlatList, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { RectButton, TouchableOpacity } from 'react-native-gesture-handler';

const CategoryRow = (props) => {
    const { t, i18n } = useTranslation();
    const { rtl, company } = useSelector((state) => ({
        rtl: state.lang.rtl,
        company: state.auth.company,
    }));
    const { item, activeId } = props;
    const [active, setActive] = useState();

    useEffect(() => {
        setActive(activeId === item.id);
    }, [activeId]);

    return (
        <TouchableOpacity activeOpacity={0.8} onPress={() => {
            setActive(true);
            props.setActive(item.id);
        }} style={{
            alignItems: "center", justifyContent: 'center', borderRadius: 20, backgroundColor: active ? colors.buttonPrimary : colors.whiteOpacity,
            paddingBottom: scale(5), paddingTop: scale(Platform.OS === 'ios' ? 5 : 2), paddingHorizontal: scale(16)
        }}>
            <Text color={active ? "white" : "#C0C0C0"} size={6.5}>{item.name}</Text>
        </TouchableOpacity>
    );
}

export default CategoryRow;