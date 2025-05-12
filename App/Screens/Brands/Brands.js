import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Linking, Platform, RefreshControl } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, Input, LottieLoading, Text } from '../../Components';
import { getCarBrandsApi } from '../../Utils/api';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { cdnImage } from '../../Utils/HelperFunctions';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';

const Brands = (props) => {
    const { t } = useTranslation();
    const { name } = props.route.params ?? {};
    const { rtl } = useSelector((state) => ({
        rtl: state.lang.rtl,
    }))

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const [page, setPage] = useState(1);
    const [pageCount, setPageCount] = useState(0);

    useEffect(() => {
        loadData(page);
    }, [page]);

    const loadData = (page) => {
        console.log("PAGE::::::: ", page);
        if (page > pageCount && pageCount !== 0) {
            return;
        }
        setLoading(true);
        getCarBrandsApi({ page: page, limit: 24, active: true, showAtHome: true }).then(res => {
            console.log("BRANDSSS::::: ", res);
            setPageCount(res.pageCount)
            setData(data.length === 0 || page === 1 ? res.data : [...data, ...res.data]);
            setLoading(false);
            setError(false);
        }).catch(error => {
            console.log("ERROR::::: ", error);
            setError(true);
            setLoading(false);
        })
    }

    const Row = (item) => {
        return (
            <TouchableOpacity key={`ind_${item.id}`} activeOpacity={0.8} onPress={() => {
                props.navigation.navigate("Search", { name: item.name, brandImage: item.image, brandId: item.id });
            }} style={{
                flex: 0.5, marginHorizontal: scale(5),
                alignItems: 'center', justifyContent: 'center', paddingVertical: scale(12),
                backgroundColor: "white", borderRadius: 10, borderWidth: 1, borderColor: "#ECECEC", marginBottom: scale(12)
            }}>
                {/* <Image source={{ uri: `${API_ENDPOINT}${item.image}` }} equalSize={11} resizeMode="contain" /> */}
                <View style={{ borderRadius: 20, overflow: "hidden" }}>
                    <FastImage source={{ uri: cdnImage(`${item.image}`, 95, scaledWidth(90)) }} style={{ width: scaledWidth(35), height: scaledWidth(35) }} resizeMode="cover" defaultSource={Images.logoDefaultSmall} />
                </View>
            </TouchableOpacity>
        );
    }

    if (error) {
        return (
            <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
                <Header title={name} />
                <View style={{
                    flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20,
                    paddingHorizontal: scale(15), marginTop: scale(4), alignItems: 'center', justifyContent: 'center', paddingBottom: scale(10), ...defaultStyles.iosBottomMargin()
                }}>
                    <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('ui-error-happened')}</Text>
                    <Button title={t('ui-retry')} style={{ alignItems: "center", paddingHorizontal: scale(20), paddingBottom: scale(2), paddingTop: scale(2) }} radius={20}
                        backgroundColor={colors.buttonPrimary} color="white" onPress={() => {
                            setPage(1);
                            loadData(1);
                        }} />
                </View>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={name} />
            <View style={{ flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20, paddingHorizontal: scale(15), marginTop: scale(4) }}>
                <FlatList showsVerticalScrollIndicator={false} style={{ flex: 1 }}
                    contentContainerStyle={{ flexGrow: 1, paddingTop: scale(14), paddingBottom: scale(10), ...defaultStyles.iosBottomMargin() }}
                    data={data} keyExtractor={(item) => item.id} removeClippedSubviews={false}
                    ListEmptyComponent={loading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noResultsFound')} />}
                    renderItem={({ item }) => Row(item)} numColumns={2}
                    onEndReachedThreshold={0.2}
                    onEndReached={(d) => {
                        if (data.length > 0) {
                            setPage(prev => {
                                if (prev > pageCount && pageCount !== 0) {
                                    return prev;
                                }
                                return prev + 1;
                            });
                        }
                    }}
                    refreshControl={<RefreshControl refreshing={loading && data.length > 0} onRefresh={() => {
                        setPage(1);
                        loadData(1);
                    }} />}
                    windowSize={21} />
            </View>
        </View>
    );
}

export default Brands;