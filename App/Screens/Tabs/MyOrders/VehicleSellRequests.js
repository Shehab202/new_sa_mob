import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, RefreshControl } from 'react-native';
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
import { useInfiniteQuery, useQueryClient } from 'react-query';
import { parsePagedQueryData } from '../../../Utils/HelperFunctions';

const VehicleSellRequests = (props) => {
    const { t, i18n } = useTranslation();
    const queryClient = useQueryClient();
    const [pageCount, setPageCount] = useState(0);

    const { sellReqList } = useSelector(state => ({
        sellReqList: state.list.sellReqList
    }));

    const sellReqData = useInfiniteQuery(['getSellRequests', sellReqList],
        ({ pageParam = 1 }) => getSellRequestsFn(pageParam), {
        getNextPageParam: (lastPage, allPages) => {
            return allPages.length + 1 > pageCount ? undefined : allPages.length + 1;
        }
    });

    async function getSellRequestsFn(page) {
        let params = { type: "SELL", page: page };
        try {
            let response = await getCarRequestsApi(params);
            console.log("RESPONSE SELL REQS:::: ", response);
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
        <View style={{
            flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20,
            marginTop: scale(4), paddingBottom: scale(10), paddingHorizontal: scale(20), ...defaultStyles.iosBottomMargin()
        }}>
            <FlatList showsVerticalScrollIndicator={false} style={{ flex: 1 }}
                contentContainerStyle={{ flexGrow: 1, paddingTop: scale(14) }} keyboardShouldPersistTaps="handled"
                refreshControl={<RefreshControl refreshing={sellReqData.isFetching && parsePagedQueryData(sellReqData).length > 0} onRefresh={() => {
                    queryClient.invalidateQueries('getSellRequests');
                }} />}
                data={parsePagedQueryData(sellReqData)} keyExtractor={(item) => item.id}
                ListEmptyComponent={sellReqData.isLoading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noResultsFound')} />}
                onEndReachedThreshold={0.2} renderItem={({ item }) => <VehicleRequestRow item={item} type={"SELL"} />}
                ItemSeparatorComponent={<View style={{ marginVertical: scale(5) }} />} onEndReached={(d) => sellReqData.fetchNextPage()}
                ListFooterComponent={sellReqData.isFetchingNextPage ? <LottieLoading loading={true} style={{ alignSelf: "stretch" }} lottieStyle={{ width: scaledWidth(100), height: scaledHeight(12) }} /> : null} />
        </View>
    );
}

export default VehicleSellRequests;