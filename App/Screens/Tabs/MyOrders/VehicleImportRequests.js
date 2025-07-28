import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Button, Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../../Components';
import CarProductItem from '../../../Components/CarProductItem';
import { getAddressesListApi, getCarRequestsApi, getSubscriptionsApi } from '../../../Utils/api';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import ShowMessage from '../../../Utils/ShowMessage';
import VehicleRequestRow from './VehicleRequestRow';

const VehicleImportRequests = (props) => {
    const { t, i18n } = useTranslation();
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);

    const { importReqList } = useSelector(state => ({
        importReqList: state.list.importReqList
    }))

    useEffect(() => {
        loadData();
    }, [importReqList]);

    const loadData = () => {
        setLoading(true);
        getCarRequestsApi({ type: "IMPORT" }).then(res => {
            console.log("RES OFFERS::: ", res.data);
            setData(res.data);
            setLoading(false);
        }).catch(error => {
            setLoading(false);
            console.log("ERROR:::: ", error);
        })
    }

    return (
        <View style={{
            flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20, 
            marginTop: scale(12), paddingBottom: scale(10), paddingHorizontal: scale(20), ...defaultStyles.iosBottomMargin()
        }}>
            <FlatList showsVerticalScrollIndicator={false} style={{ flex: 1 }}
                contentContainerStyle={{ flexGrow: 1, paddingTop: scale(14) }}
                data={data} keyExtractor={(item) => item.id}
                ListEmptyComponent={loading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noResultsFound')} />}
                renderItem={({ item }) => <VehicleRequestRow item={item} type={"IMPORT"} />}
                ItemSeparatorComponent={<View style={{ marginVertical: scale(5) }} />} />
        </View>
    );
}

export default VehicleImportRequests;