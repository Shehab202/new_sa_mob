import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, RefreshControl, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Image, LottieLoading, RadioButton, Switch, Text, Button, Icon } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { deleteMyNotifApi, getNotifApi } from '../../Utils/api';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import { API_ENDPOINT } from '../../configs';
import ShowMessage from '../../Utils/ShowMessage';
import { refresh } from '../../Redux/list';

const NotifRow = (props) => {
    const { t, i18n } = useTranslation();
    const navigation = useNavigation();
    const { item } = props;
    const { rtl } = useSelector((state) => ({
        rtl: state.lang.rtl,
    }));
    const dispatch = useDispatch();

    const [loading, setLoading] = useState(false);

    const deleteNotif = () => {
        setLoading(true);
        deleteMyNotifApi(item.notification.id).then(res => {
            setLoading(false);
            dispatch(refresh(['notifList']));
            ShowMessage(t('notifDeletedSuccess'));
        }).catch(error => {
            ShowMessage(error, 'fail');
            setLoading(false);
        })
    }

    //${t('orderNum')}: ${item.notification.title}

    return (
        <View style={{
            alignSelf: 'stretch', borderWidth: 1, borderColor: colors.inputBorder, borderRadius: 15,
            paddingHorizontal: scale(10), paddingTop: scale(8), paddingBottom: scale(8), marginHorizontal: scale(20)
        }}>
            <Text size={6} color={colors.textTriary} style={{ lineHeight: lineScale(8) }}>{moment(item.notification.createdAt).locale('en').format('DD/MM/YYYY - hh:mm A')}</Text>
            <Text size={8} bold style={{ lineHeight: lineScale(10), marginVertical: scale(2) }}>{item.notification.subjectType === 'ADMIN' || item.notification.subjectType === 'ALERT_PRODUCT' || item.notification.subjectType === 'PROMOCODE' ? t('admin') : `${item.notification.title}`}</Text>
            <Text size={7} color={colors.textFourth} style={{ lineHeight: lineScale(9) }}>{item.notification.description}</Text>

            {item.notification.subjectType === 'ORDER' || item.notification.subjectType === 'car_order' || item.notification.subjectType === 'ALERT_PRODUCT' ?
                <Button title={item.notification.subjectType === 'ALERT_PRODUCT' ? t('showCar') : t('showOrder')} color={"white"} size={7} radius={20}
                    style={{ width: scaledWidth(35) }} backgroundColor={colors.buttonPrimary} onPress={() => {
                        if (item.notification.subjectType === 'car_order') {
                            navigation.navigate('OrderDetails', { id: item.notification.subject.id });
                        }
                    }} /> : null}
            {item.notification.image ? <Image source={{ uri: `${item.notification.image}` }} style={{ flex: 1, borderRadius: 20, height: scaledHeight(20) }} resizeMode="cover" /> : null}

            {/* <TouchableOpacity disabled={loading} activeOpacity={0.8} onPress={() => {
                deleteNotif();
            }} style={{ position: 'absolute', top: scale(6), right: scale(8), alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: "#DBDBDB", backgroundColor: "#F3F3F3", ...defaultStyles.circle(8) }}>
                {loading ? <ActivityIndicator color={"black"} /> : <Icon name="delete" type="AntDesign" color="black" size={8} />}
            </TouchableOpacity> */}
        </View>
    );
}

export default NotifRow;