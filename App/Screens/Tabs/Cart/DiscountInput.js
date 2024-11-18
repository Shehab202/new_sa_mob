import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Icon, Image, RadioButton, Text, Input } from '../../../Components';
import { API_ENDPOINT } from '../../../configs';
import { clearCart } from '../../../Redux/cart';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';

const DiscountInput = (props) => {
    const { t } = useTranslation();
    const { discountCode } = useSelector(state => ({
        discountCode: state.cart.discountCode,
    }))
    const [code, setCode] = useState();

    return (
        <View style={{
            marginTop: scale(10), marginHorizontal: scale(20), borderTopColor: "#E9E9E9",
            borderTopWidth: 1, paddingTop: scale(8), alignItems: "center"
        }}>
            <View style={{
                alignSelf: 'stretch', borderRadius: 30, borderWidth: 1, borderColor: "rgba(123, 158, 188, 0.45)", flexDirection: 'row', alignItems: "center",
                backgroundColor: "white", paddingHorizontal: scale(10), marginTop: scale(6)
            }}>
                <Image source={Images.discountGif} equalSize={10} resizeMode="contain" />
                <View style={{ flex: 1, paddingHorizontal: scale(4) }}>
                    <Text color="#141513" size={7} style={{ lineHeight: lineScale(8.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('discountCode')}</Text>
                    <Input name="discount" containerStyle={{ alignSelf: 'stretch', height: scaledHeight(Platform.OS === 'ios' ? 3.5 : 4), flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                        onChangeText={(text) => { setCode(text) }} placeholder={t('discountCode')} cursorColor="black" style={{ color: "black" }} />
                </View>

                <TouchableOpacity activeOpacity={0.8} style={{
                    backgroundColor: "#7EA91A", alignItems: "center", justifyContent: "center",
                    ...defaultStyles.circle(7)
                }} onPress={() => {

                }}>
                    <Icon name="check" type="FontAwesome" color="white" size={8} />
                </TouchableOpacity>
            </View>

            <Text color={colors.textSecondary} size={7} style={{ lineHeight: lineScale(9), marginTop: scale(8), textAlign: 'center' }}>{`${t('discountCodeMsg1')} ${20.0} ${t('EG')} ${t('discountCodeMsg2')}`}</Text>
        </View>
    );
}

export default DiscountInput;