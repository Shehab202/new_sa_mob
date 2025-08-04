import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, RefreshControl, TouchableOpacity, View } from 'react-native';
import { useInfiniteQuery, useQueryClient } from 'react-query';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Empty, Header, Icon, Input, LottieLoading, Text } from '../../../Components';
import { getCarOrdersApi } from '../../../Utils/api';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { parsePagedQueryData } from '../../../Utils/HelperFunctions';
import { scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import OrderRow from './OrderRow';

const CurrentOrders = (props) => {
    const { t, i18n } = useTranslation();
    const queryClient = useQueryClient();
    const { text, category, type } = props;
    const { orderList } = useSelector((state) => ({
        orderList: state.list.orderList,
    }));
    const [pageCount, setPageCount] = useState(0);

    const ordersData = useInfiniteQuery(['getCarOrders', text, category, type, orderList],
        ({ pageParam = 1 }) => getCartOrdersFn(text, category, type, pageParam), {
        getNextPageParam: (lastPage, allPages) => {
            return allPages.length + 1 > pageCount ? undefined : allPages.length + 1;
        }
    });

    async function getCartOrdersFn(text, category, type, page) {
        let params = { search: text, page: page, finished: false };
        if (category) {
            params.category = category;
        }
        if (type && type.value) {
            params.type = type.value;
        }
        try {
            let response = await getCarOrdersApi(params);
            console.log("RESPONSE CURRENT ORDERS:::: ", response);
            if (response.data) {
                setPageCount(response.pageCount);
                return response.data;
            }
            throw response.data;
        }
        catch (error) {
            console.log("ERROR:::: ", error);
            throw new Error(error);
        }
    }

    return (
        <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, marginTop: scale(12), paddingHorizontal: scale(20) }}>
            <Text bold size={7.5} style={{ marginTop: scale(2) }}>{type && type.name ? type.name : t('allOrders')}</Text>
            <FlatList style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1, paddingTop: scale(6), paddingBottom: scale(14) }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
                refreshControl={<RefreshControl refreshing={ordersData.isFetching && parsePagedQueryData(ordersData).length > 0} onRefresh={() => {
                    queryClient.invalidateQueries('getCarOrders');
                }} />}
                ListEmptyComponent={ordersData.isLoading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty image={Images.emptyOrders} text={t('noOrdersFound')} subText={t('browseCarToAddOrders')} />}
                onEndReachedThreshold={0.2} ItemSeparatorComponent={<View style={{ marginVertical: scale(5) }} />}
                data={parsePagedQueryData(ordersData)} renderItem={({ item }) => <OrderRow data={item} />} onEndReached={(d) => ordersData.fetchNextPage()}
                ListFooterComponent={ordersData.isFetchingNextPage ? <LottieLoading loading={true} style={{ alignSelf: "stretch" }} lottieStyle={{ width: scaledWidth(100), height: scaledHeight(12) }} /> : null} />
        </View>
    );
}

export default CurrentOrders;