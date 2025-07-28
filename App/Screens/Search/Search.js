import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { useInfiniteQuery, useQuery, useQueryClient } from 'react-query';
import { getProductsApi } from '../../Utils/api';
import { parsePagedQueryData } from '../../Utils/HelperFunctions';
import CarProductItem from '../../Components/CarProductItem';
import { API_ENDPOINT } from '../../configs';
import CarsInShipmentList from '../Tabs/Home/CarsInShipmentList';

const Search = (props) => {
    const { t, i18n } = useTranslation();
    const { user, searchList } = useSelector((state) => ({
        user: state.auth.user,
        searchList: state.list.searchList,
    }));
    const queryClient = useQueryClient();
    const { name, type, brandImage, bannerImage, filterByFlag, category, brandId, tags, sortProp } = props.route.params || {};
    const [fetching, setFetching] = useState(false);
    const [text, setText] = useState('');
    const [page, setPage] = useState(1);
    const [pageCount, setPageCount] = useState(0);
    const startFilter = () => {
        let _filter = {};
        brandId ? _filter.brands = brandId : null;
        tags ? _filter.tags = tags : null;
        return _filter;
    }
    const [arrange, setArrange] = useState(sortProp ?? { name: t('all1'), id: 1, value: "" });
    const [filterParams, setFilterParams] = useState(startFilter());
    const [shipmentList, setShipmentList] = useState([]);
    const filterData = useRef();

    // useEffect(() => {
    //     queryClient.invalidateQueries('getProducts');
    // }, []);

    useEffect(() => {
        if (type && type === 'CARS_FOR_IMPORT') {
            loadData();
        }
    }, [searchList]);

    const loadData = () => {
        getProductsApi({ limit: 7, inShipping: true, active: true }).then(res => {
            setShipmentList(res.data);
        });
    }

    const searchData = useInfiniteQuery(['getProducts', text, arrange, filterParams, searchList],
        ({ pageParam = 1 }) => getProductsFn(text, arrange, filterParams, pageParam), {
        getNextPageParam: (lastPage, allPages) => {
            return allPages.length + 1 > pageCount ? undefined : allPages.length + 1;
        }
    });

    async function getProductsFn(text, arrange, filterParams, page) {
        let params = { search: text, page: page, active: true };
        // if (user && user.id) {
        //     params.userId = user.id;
        // }
        if (category) {
            params.category = category;
        }
        if (filterByFlag) {
            params[filterByFlag] = true;
        }
        if (arrange.value) {
            params.sort = arrange.value;
        }
        try {
            setFetching(!fetching);
            console.log("PARAMS:::: ", { ...params, ...filterParams });
            let response = await getProductsApi({ ...params, ...filterParams });
            console.log("RESPONSE:::: ", response);
            setFetching(!fetching);
            if (response.data) {
                setPageCount(response.pageCount);
                return response.data;
            }
            throw response.data;
        }
        catch (error) {
            setFetching(!fetching);
            console.log("ERROR:::: ", error);
            throw new Error(error);
        }
    }

    const renderBrandImage = () => {
        if (!brandImage) {
            return;
        }
        return (
            <View style={{
                alignItems: 'center', justifyContent: 'center', paddingVertical: scale(12), alignSelf: 'center', marginBottom: scale(12),
                backgroundColor: "white", borderRadius: 10, borderWidth: 1, borderColor: "#ECECEC", width: scaledWidth(25), height: scaledHeight(9)
            }}>
                <Image source={{ uri: `${brandImage}` }} equalSize={14} resizeMode="contain" />
            </View>
        );
    }

    const renderInput = () => {
        return (
            <Input name="text" containerStyle={{
                backgroundColor: "rgba(248, 248, 248, 0.1)", borderWidth: 1, borderColor: "rgba(223, 223, 223, 0.3)",
                borderRadius: 20, marginHorizontal: scale(20)
            }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: scale(8) }} startIcon={<Icon name="search" type="Feather" color="white" size={9} />}
                color="white" cursorColor="white" size={6.5} onChangeText={(text) => {
                    setText(text);
                }} placeholder={t('search1')} />
        );
    }

    const renderFilters = () => {
        if (!name) {
            return;
        }
        return (
            <View style={{
                alignSelf: 'stretch', marginHorizontal: scale(20), marginTop: scale(10),
                flexDirection: 'row', alignItems: 'center'
            }}>
                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    props.navigation.navigate('FilterModal', {
                        filterParams: filterData.current, onApply: (filter, _filterData) => {
                            setFilterParams(filter);
                            filterData.current = _filterData;
                        }
                    })
                }} style={{
                    alignSelf: "stretch", flex: 1, flexDirection: 'row', alignItems: 'center',
                    backgroundColor: "rgba(248, 248, 248, 0.1)", borderColor: "rgba(223, 223, 223, 0.3)", borderRadius: 20,
                    paddingHorizontal: scale(6), paddingVertical: scale(4), borderWidth: 1
                }}>
                    <Image source={Images.filter} equalSize={7} resizeMode="contain" />
                    <View style={{ flex: 1 }}>
                        <Text color="white" bold size={6.5} style={{ lineHeight: lineScale(8.5), paddingHorizontal: scale(8) }}>{t('advancedSearch')}</Text>
                    </View>
                    <Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={7} reverse style={{ paddingStart: scale(8) }} />
                </TouchableOpacity>
                <View style={{ marginHorizontal: scale(4) }} />
                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    props.navigation.navigate('ArrangeFilterModal', { arrange: arrange, onApply: (type) => setArrange(type) })
                }} style={{
                    alignSelf: "stretch", flex: 1, flexDirection: 'row', alignItems: 'center',
                    backgroundColor: "rgba(248, 248, 248, 0.1)", borderColor: "rgba(223, 223, 223, 0.3)", borderRadius: 20,
                    paddingHorizontal: scale(6), paddingVertical: scale(4), borderWidth: 1
                }}>
                    <Image source={Images.arrange} equalSize={5.5} resizeMode="contain" />
                    <View style={{ flex: 1 }}>
                        <Text color="white" bold size={6.5} style={{ lineHeight: lineScale(8.5), paddingHorizontal: scale(8) }}>{t('Arrangement')}</Text>
                    </View>
                    <Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={7} reverse style={{ paddingStart: scale(8) }} />
                </TouchableOpacity>
            </View>
        );
    }

    const renderBanner = () => {
        if (bannerImage) {
            return (
                <View style={{
                    alignSelf: 'stretch', marginHorizontal: scale(20), marginTop: scale(12), borderColor: "#393939",
                    borderWidth: 1, borderRadius: 10, overflow: "hidden", height: scaledHeight(11)
                }}>
                    <Image source={{ uri: bannerImage }} style={{ flex: 1 }} resizeMode="contain" />
                </View>
            );
        }
    }

    const renderShipmentList = () => {
        if (type && type === 'CARS_FOR_IMPORT' && shipmentList.length > 0) {
            return (
                <View style={{ alignSelf: 'stretch', marginBottom: scale(8) }}>
                    <CarsInShipmentList data={shipmentList} fromSearch />
                    <Text bold size={7} style={{ marginHorizontal: scale(20), lineHeight: lineScale(9) }}>{name}</Text>
                </View>
            );
        }
        return (
            <View style={{ paddingTop: scale(10) }} />
        );
    }

    const renderRequestButton = () => {
        if (type === 'CARS_FOR_SALE' || type === 'CARS_FOR_IMPORT') {
            return (
                <View style={{
                    alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                    shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                    shadowColor: '#000000',
                    shadowRadius: 10,
                    shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                }}>
                    <Button radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                        style={{
                            alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0,
                            marginHorizontal: scale(20), marginVertical: scale(12), flexDirection: 'row', alignItems: "center"
                        }} onPress={() => {
                            if (!user.id) {
                                props.navigation.navigate('LoginModal');
                                return;
                            }
                            props.navigation.navigate('VehicleRequestModal', { requestType: type === 'CARS_FOR_SALE' ? "BUY" : "IMPORT", title: type === 'CARS_FOR_SALE' ? t('buyRequest') : t('importRequest') });
                        }}>
                        <Icon name="plus" type="Entypo" color="white" size={11} style={{ marginTop: scale(4) }} />
                        <Text size={8} color="white" style={{ marginHorizontal: scale(2) }}>{type === 'CARS_FOR_SALE' ? t('buyRequest') : t('importRequest')}</Text>
                    </Button>
                </View>
            );
        }
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={name ? name : ""} styledText type={type} />
            {renderBrandImage()}
            {renderInput()}
            {renderFilters()}
            {renderBanner()}
            <View style={{ flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20, marginTop: scale(14) }}>
                <FlatList showsVerticalScrollIndicator={false} keyExtractor={item => item.id}
                    onEndReachedThreshold={0.2} style={{ flex: 1 }}
                    ListHeaderComponent={renderShipmentList()} 
                    contentContainerStyle={[{ flexGrow: 1 }, type === 'CARS_FOR_SALE' || type === 'CARS_FOR_IMPORT' ? { paddingBottom: scale(8) } : { paddingBottom: scale(6), ...defaultStyles.iosBottomMargin() }]}
                    onEndReached={(d) => searchData.fetchNextPage()} keyboardShouldPersistTaps="handled"
                    ListEmptyComponent={searchData.isLoading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty image={Images.emptySearch} text={t('noSearchFound')} subText={t('pleaseTryAgain')} />}
                    data={parsePagedQueryData(searchData)} renderItem={({ item }) => <CarProductItem data={item} padding />}
                    ItemSeparatorComponent={<View style={{ marginVertical: scale(5) }} />}
                    ListFooterComponent={searchData.isFetchingNextPage ? <LottieLoading loading={true} style={{ alignSelf: "stretch" }} lottieStyle={{ width: scaledWidth(100), height: scaledHeight(12) }} /> : null}
                    removeClippedSubviews={true}
                />
                {renderRequestButton()}
            </View>
        </View>
    );
}

export default Search;