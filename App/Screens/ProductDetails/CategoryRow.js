import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { View, ScrollView, I18nManager, FlatList, Platform, Linking } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { RectButton, TouchableOpacity } from 'react-native-gesture-handler';

const CategoryRow = (props) => {
    const { t } = useTranslation();
    const { rtl } = useSelector((state) => ({
        rtl: state.lang.rtl,
    }));
    const { item, activeId } = props;
    const [active, setActive] = useState();

    useEffect(() => {
        setActive(activeId.id === item.id);
    }, [activeId]);

    return (
        <TouchableOpacity activeOpacity={0.8} onPress={() => {
            setActive(true);
            props.setActive(item);
        }} style={{
            alignItems: "center", justifyContent: 'center', borderRadius: 8, backgroundColor: active ? "#D5E5F2" : "#F5F5F5",
            paddingBottom: scale(5), paddingTop: scale(Platform.OS === 'ios' ? 5 : 2), paddingHorizontal: scale(14), flexDirection: 'row'
        }}>
            <Image source={item.image} equalSize={5.5} />
            <View style={{ marginHorizontal: scale(3) }} />
            <Text size={6.5}>{item.name}</Text>
        </TouchableOpacity>
    );
}

export default CategoryRow;