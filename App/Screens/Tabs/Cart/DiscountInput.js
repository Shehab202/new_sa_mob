import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Icon, Image, RadioButton, Text, Input, Button } from '../../../Components';
import { API_ENDPOINT } from '../../../configs';
import { clearCart } from '../../../Redux/cart';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { parseNum } from '../../../Utils/HelperFunctions';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';

const DiscountInput = (props) => {
    const { t } = useTranslation();
    const { value, loading } = props;
    const { discountCode, company } = useSelector(state => ({
        discountCode: state.cart.discountCode,
        company: state.auth.company
    }))
    const [code, setCode] = useState();
    const inpRef = useRef();

    if (company && company.enablePromocodes) {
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
                        <Input name="discount" containerStyle={{ alignSelf: 'stretch', flex: 1 }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                            customRef={r => inpRef.current = r}
                            onChangeText={(text) => { setCode(text) }} placeholder={t('discountCode')} cursorColor="black" style={{ color: "black" }} />
                    </View>

                    {value ? <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <TouchableOpacity activeOpacity={0.8} style={{
                            backgroundColor: "#7EA91A", alignItems: "center", justifyContent: "center",
                            ...defaultStyles.circle(7)
                        }} disabled={true} onPress={() => {

                        }}>
                            <Icon name="check" type="FontAwesome" color="white" size={8} />
                        </TouchableOpacity>
                        <View style={{ marginHorizontal: scale(4) }} />
                        <TouchableOpacity activeOpacity={0.8} style={{ alignItems: "center", justifyContent: "center" }} onPress={() => {
                            inpRef.current.clear();
                            setCode('');
                            props.onConfirmPromo(null);
                        }}>
                            {loading ? <ActivityIndicator color={"black"} /> : <Icon name="closecircleo" type="AntDesign" color={"black"} size={10} />}
                        </TouchableOpacity>
                    </View> : <Button title={t('activate')} radius={20} size={6} color="white" backgroundColor={colors.buttonPrimary}
                        style={{ paddingHorizontal: scale(20) }} loading={loading} onPress={() => {
                            props.onConfirmPromo(code);
                        }} />}
                </View>

                {value ? <Text color={colors.textSecondary} size={7} style={{ lineHeight: lineScale(9), marginTop: scale(8), textAlign: 'center' }}>{`${t('discountCodeMsg1')}`} <Text color={colors.textSecondary} size={8.2} currency>{"SAR"}</Text> {`${parseNum.format(value)}`} {`${t('discountCodeMsg2')}`}</Text> : null}
            </View>
        );
    }
}

export default DiscountInput;