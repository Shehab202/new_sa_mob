import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { refresh } from '../../Redux/list';
import { deleteCarOffersApi, getAddressesListApi } from '../../Utils/api';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import ShowMessage from '../../Utils/ShowMessage';

const RequestRow = (props) => {
    const { t } = useTranslation();
    const { item } = props;
    const { rtl } = useSelector(state => ({
        rtl: state.lang.rtl,
    }))
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();

    const deleteCarOffer = () => {
        setLoading(true);
        console.log("ITEM ID:::: ", item.id);
        deleteCarOffersApi(item.id).then(res => {
            setLoading(false);
            dispatch(refresh(['subList']));
            ShowMessage(t('followOfferCanceled'), 'success');
        }).catch(error => {
            ShowMessage(error, 'fail');
            setLoading(false);
        });
    }

    return (
        <View style={{
            alignSelf: 'stretch', borderRadius: 10, borderWidth: 1, borderColor: "#ECECEC", marginHorizontal: scale(20),
            paddingHorizontal: scale(12), paddingVertical: scale(10)
        }}>
            <View style={{ alignSelf: "stretch", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between" }}>
                <View style={{ alignSelf: "stretch" }}>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('brand')}</Text>
                    {item.class ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('class')}</Text> : null}
                    {item.carType ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('carType')}</Text> : null}
                    {item.model ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('model')}</Text> : null}
                    {item.structureType ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('structureType')}</Text> : null}
                    {item.carStatus ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('status')}</Text> : null}
                    {item.exteriorColor ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('extColor')}</Text> : null}
                    {item.interiorColor ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('inColor')}</Text> : null}
                    {item.location ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('carLocation')}</Text> : null}
                    {item.fromPrice ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('priceFrom')}</Text> : null}
                    {item.toPrice ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{t('priceTo')}</Text> : null}
                </View>
                <View style={{ alignSelf: 'stretch', alignItems: "flex-end", flex: 1 }}>
                    <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{typeof item.brand.name === 'object' ? rtl ? item.brand.name.ar : item.brand.name.en : item.brand.name}</Text>
                    {item.class ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{typeof item.class.name === 'object' ? rtl ? item.class.name.ar : item.class.name.en : item.class.name}</Text> : null}
                    {item.carType ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{typeof item.carType.name === 'object' ? rtl ? item.carType.name.ar : item.carType.name.en : item.carType.name}</Text> : null}
                    {item.model ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{item.model}</Text> : null}
                    {item.structureType ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{typeof item.structureType.name === 'object' ? rtl ? item.structureType.name.ar : item.structureType.name.en : item.structureType.name}</Text> : null}
                    {item.carStatus ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{typeof item.carStatus.name === 'object' ? rtl ? item.carStatus.name.ar : item.carStatus.name.en : item.carStatus.name}</Text> : null}
                    {item.exteriorColor ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{typeof item.exteriorColor.name === 'object' ? rtl ? item.exteriorColor.name.ar : item.exteriorColor.name.en : item.exteriorColor.name}</Text> : null}
                    {item.interiorColor ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{typeof item.interiorColor.name === 'object' ? rtl ? item.interiorColor.name.ar : item.interiorColor.name.en : item.interiorColor.name}</Text> : null}
                    {item.location ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{typeof item.location.name === 'object' ? rtl ? item.location.name.ar : item.location.name.en : item.location.name}</Text> : null}
                    {item.fromPrice ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{`${item.fromPrice} ${t('EG')}`}</Text> : null}
                    {item.toPrice ? <Text color={colors.textFourth} size={7} style={{ lineHeight: lineScale(9) }}>{`${item.toPrice} ${t('EG')}`}</Text> : null}
                </View>
            </View>
            <TouchableOpacity disabled={loading} activeOpacity={0.8} style={{
                borderRadius: 20, flex: 1, backgroundColor: "#EDEDED", marginTop: scale(6),
                paddingTop: scale(4), paddingBottom: scale(6), alignItems: 'center', justifyContent: 'center'
            }} onPress={() => {
                deleteCarOffer();
            }}>
                {loading ? <ActivityIndicator color={colors.textSecondary} size={responsiveFontSize(9)} /> : <Text color={colors.textSecondary} size={7}>{t('stopTrackingOffer')}</Text>}
            </TouchableOpacity>
        </View>
    );
}

export default RequestRow;