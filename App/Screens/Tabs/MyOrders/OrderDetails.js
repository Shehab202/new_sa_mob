import moment from 'moment';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Button, Empty, Header, Icon, Input, LottieLoading, Text } from '../../../Components';
import { getCarOrderDetailApi, getCarOrdersApi } from '../../../Utils/api';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { parsePagedQueryData } from '../../../Utils/HelperFunctions';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import ShowMessage from '../../../Utils/ShowMessage';

const OrderDetails = (props) => {
    const { t, i18n } = useTranslation();
    const { id } = props.route.params ?? {};
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState();
    const [error, setError] = useState(false);

    const getData = () => {
        setLoading(true);
        console.log("ID::: ", id);
        getCarOrderDetailApi(id).then(res => {
            setData(res.data);
            setLoading(false);
            setError(false);
        }).catch(error => {
            setError(true);
            ShowMessage(error, 'fail');
            setLoading(false);
        });
    }

    useEffect(() => {
        getData();
    }, []);

    if (loading || error) {
        return (
            <View style={{
                flex: 1, backgroundColor: colors.statusBarPrimary
            }}>
                <Header title={t('orderDetails')} />

                <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: scale(10), alignItems: "center", justifyContent: "center" }}>
                    {loading ? <LottieLoading loading={true} /> : <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' }}>
                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('ui-error-happened')}</Text>
                        <Button title={t('ui-retry')} style={{ alignItems: "center", paddingHorizontal: scale(20), paddingBottom: scale(2), paddingTop: scale(2) }} radius={20}
                            backgroundColor={colors.buttonPrimary} color="white" onPress={() => {
                                getData();
                            }} />
                    </View>}
                </View>
            </View>
        );
    }

    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header title={t('orderDetails')} />
            <View style={{ marginHorizontal: scale(20), alignSelf: "stretch" }}>
                <Text color={"#A5A5A5"} size={6} style={{ lineHeight: lineScale(8), }}>{moment(data.createdAt).format("DD/MM/YYYY - hh:mm A")}</Text>
                <Text bold color="white" size={7} style={{ lineHeight: lineScale(9), marginBottom: scale(2) }}>{`${t('orderNum')}: ${data.orderNumber}`}</Text>
                <View style={{
                    alignSelf: 'stretch', alignItems: 'center', justifyContent: "center", borderRadius: 15, marginTop: scale(6),
                    paddingVertical: scale(4), backgroundColor: colors.buttonPrimary, marginBottom: scale(4)
                }}>
                    <Text size={6.5} color={"white"} style={{ lineHeight: lineScale(8.5) }}>{typeof data.status.name === 'object' ? rtl ? data.status.name.ar : data.status.name.en : data.status.name}</Text>
                </View>
            </View>

            <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, marginTop: scale(12) }}>
                <View style={{ flex: 1, paddingHorizontal: scale(20) }}>

                </View>
                <View style={{
                    alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                    shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                    shadowColor: '#000000',
                    shadowRadius: 10,
                    shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                }}>

                </View>
            </View>
        </View>
    );
}

export default OrderDetails;