import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { getAddressesListApi } from '../../Utils/api';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import ShowMessage from '../../Utils/ShowMessage';

const RequestRow = (props) => {
    const { t } = useTranslation();
    const { rtl } = useSelector(state => ({
        rtl: state.lang.rtl,
    }))
    const [loading, setLoading] = useState(false);

    return (
        <View style={{
            alignSelf: 'stretch', borderRadius: 10, borderWidth: 1, borderColor: "#ECECEC", marginHorizontal: scale(20),
            paddingHorizontal: scale(12), paddingVertical: scale(10)
        }}>
            <View style={{ alignSelf: "stretch", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between" }}>
                <View style={{ alignSelf: "stretch" }}>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('brand')}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('carType')}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('class')}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('model')}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('structureType')}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('status')}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('extColor')}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('inColor')}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('carLocation')}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('price')}</Text>
                </View>
                <View style={{ alignSelf: 'stretch', alignItems: "flex-end", flex: 1 }}>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{rtl ? "مرسيدس" : "Mercedes"}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{"EQB"}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{"EQ"}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{"2023"}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{"جيب"}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{rtl ? "مستعملة" : "Used"}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{rtl ? "اسود" : "Black"}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{rtl ? "اسود" : "Black"}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{rtl ? "الرياض" : "Riyadh"}</Text>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{`140000 ${t('EG')}`}</Text>
                </View>
            </View>
            <TouchableOpacity disabled={loading} activeOpacity={0.8} style={{
                borderRadius: 20, flex: 1, backgroundColor: "#EDEDED", marginTop: scale(6),
                paddingTop: scale(4), paddingBottom: scale(6), alignItems: 'center', justifyContent: 'center'
            }} onPress={() => {

            }}>
                {loading ? <ActivityIndicator color={colors.textSecondary} size={responsiveFontSize(9)} /> : <Text color={colors.textSecondary} size={7}>{t('stopTrackingOffer')}</Text>}
            </TouchableOpacity>
        </View>
    );
}

export default RequestRow;