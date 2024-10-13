import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, RefreshControl } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Image, LottieLoading, RadioButton, Switch, Text, Button, Icon } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { getNotifApi } from '../../Utils/api';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import { API_ENDPOINT } from '../../configs';

const NotifRow = (props) => {
    const { t, i18n } = useTranslation();
    const navigation = useNavigation();
    const { item } = props;
    const { rtl } = useSelector((state) => ({
        rtl: state.lang.rtl,
    }));

    const [loading, setLoading] = useState(false);

    return (
        <View style={{
            alignSelf: 'stretch', borderWidth: 1, borderColor: colors.inputBorder, borderRadius: 15,
            paddingHorizontal: scale(10), paddingTop: scale(8), paddingBottom: scale(8), marginHorizontal: scale(20)
        }}>
            <Text size={6} color={colors.textTriary} style={{ lineHeight: lineScale(8) }}>{moment(item.createdAt).locale('en').format('DD/MM/YYYY - hh:mm A')}</Text>
            <Text size={8} bold style={{ lineHeight: lineScale(10), marginVertical: scale(2) }}>{item.subjectType === 'ADMIN' || item.subjectType === 'ALERT_PRODUCT' || item.subjectType === 'PROMOCODE' ? t('admin') : `${t('orderNum')}: ${item.order.orderNumber}`}</Text>
            <Text size={7} color={colors.textFourth} style={{ lineHeight: lineScale(9) }}>{item.description}</Text>

            {item.subjectType === 'ORDER' || item.subjectType === 'CHANGE_ORDER_STATUS' || item.subjectType === 'ALERT_PRODUCT' ?
                <Button title={item.subjectType === 'ALERT_PRODUCT' ? t('showCar') : t('showOrder')} color={"white"} size={7} radius={20}
                    style={{ width: scaledWidth(35) }} backgroundColor={colors.buttonPrimary} onPress={() => {

                    }} /> : null}
            {item.image ? <Image source={{ uri: `${API_ENDPOINT}${item.image}` }} style={{ flex: 1, borderRadius: 20, height: scaledHeight(20) }} resizeMode="cover" /> : null}

            <TouchableOpacity activeOpacity={0.8} onPress={() => {

            }} style={{ position: 'absolute', top: scale(6), right: scale(8), alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: "#DBDBDB", backgroundColor: "#F3F3F3", ...defaultStyles.circle(8) }}>
                <Icon name="delete" type="AntDesign" color="black" size={8} />
            </TouchableOpacity>
        </View>
    );
}

export default NotifRow;