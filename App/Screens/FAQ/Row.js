import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';

const Row = props => {
    const { t, i18n } = useTranslation();
    const { rtl, company } = useSelector((state) => ({
        rtl: state.lang.rtl,
        company: state.auth.company,
    }));
    const { item, pressed, activeId } = props;
    const [active, setActive] = useState(activeId === item.id);

    useEffect(() => {
        setActive(activeId === item.id);
    }, [activeId]);

    const renderAnswer = () => {
        if (!active) {
            return;
        }
        return (
            <View style={{
                borderTopColor: "#DFDFDF", borderTopWidth: 1, alignSelf: "stretch", paddingHorizontal: scale(15),
                backgroundColor: "#F4F5F7", paddingVertical: scale(8), borderBottomLeftRadius: 20, borderBottomRightRadius: 20
            }}>
                <Text size={6.5} color="#515151" style={{ lineHeight: lineScale(8.5) }}>{typeof item.answer === 'object' ? rtl ? item.answer.ar : item.answer.en : item.answer}</Text>
            </View>
        );
    }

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
                <View style={{ flex: 1 }}>
                    <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{typeof item.question === 'object' ? rtl ? item.question.ar : item.question.en : item.question}</Text>
                </View>
                <Icon name={active ? "keyboard-arrow-up" : "keyboard-arrow-down"} type="MaterialIcons" color={colors.textSecondary} size={11} />
            </TouchableOpacity>
            {renderAnswer()}
        </View>
    );
}

export default Row;