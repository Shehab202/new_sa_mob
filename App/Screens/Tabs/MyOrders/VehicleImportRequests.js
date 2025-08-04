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

const VehicleImportRequests = (props) => {
    const { t, i18n } = useTranslation();
    const queryClient = useQueryClient();
    const [pageCount, setPageCount] = useState(0);

    const { importReqList } = useSelector(state => ({
        importReqList: state.list.importReqList
    }));

    const importReqData = useInfiniteQuery(['getImportRequests', importReqList],
        ({ pageParam = 1 }) => getImportRequestsFn(pageParam), {
        getNextPageParam: (lastPage, allPages) => {
            return allPages.length + 1 > pageCount ? undefined : allPages.length + 1;
        }
    });

    async function getImportRequestsFn(page) {
        let params = { type: "IMPORT", page: page };
        try {
            let response = await getCarRequestsApi(params);
            console.log("RESPONSE IMPORT REQS:::: ", response);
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
            marginTop: scale(12), paddingBottom: scale(10), paddingHorizontal: scale(20), ...defaultStyles.iosBottomMargin()
        }}>
            <FlatList showsVerticalScrollIndicator={false} style={{ flex: 1 }} keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ flexGrow: 1, paddingTop: scale(14) }}
                refreshControl={<RefreshControl refreshing={importReqData.isFetching && parsePagedQueryData(importReqData).length > 0} onRefresh={() => {
                    queryClient.invalidateQueries('getImportRequests');
                }} />}
                data={parsePagedQueryData(importReqData)} keyExtractor={(item) => item.id}
                ListEmptyComponent={importReqData.isLoading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noResultsFound')} />}
                onEndReachedThreshold={0.2} renderItem={({ item }) => <VehicleRequestRow item={item} type={"IMPORT"} />} onEndReached={(d) => importReqData.fetchNextPage()}
                ItemSeparatorComponent={<View style={{ marginVertical: scale(5) }} />}
                ListFooterComponent={importReqData.isFetchingNextPage ? <LottieLoading loading={true} style={{ alignSelf: "stretch" }} lottieStyle={{ width: scaledWidth(100), height: scaledHeight(12) }} /> : null} />
        </View>
    );
}

export default VehicleImportRequests;