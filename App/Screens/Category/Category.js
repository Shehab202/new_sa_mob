import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Linking, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, Input, LottieLoading, Text } from '../../Components';
import { getSpecialListApi } from '../../Utils/api';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';

const Category = (props) => {
    const { t } = useTranslation();
    const { name, id } = props.route.params ?? {};
    const { rtl } = useSelector((state) => ({
        rtl: state.lang.rtl,
    }))

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setLoading(true);
        getSpecialListApi({ limit: 100 }).then(res => {
            setData(res.data);
            // console.log("RESULT BRANCHES:::: ", res.data);
            setLoading(false);
        }).catch(error => {
            setLoading(false);
            ShowMessage(error, 'fail');
        })
    }

    const Row = (item) => {
        return (
            <TouchableOpacity activeOpacity={0.8} onPress={() => {
                props.navigation.navigate("Search", { name: typeof item.name === 'object' ? rtl ? item.name.ar : item.name.en : item.name, bannerImage: item.cover, tags: item.id });
            }} style={{
                alignItems: 'center', justifyContent: 'center', alignSelf: "stretch", flex: 0.5, marginBottom: scale(14), 
                marginHorizontal: scale(5),
            }}>
                {/* <Image source={{ uri: `${API_ENDPOINT}${item.image}` }} equalSize={11} resizeMode="contain" /> */}
                <View style={{ borderRadius: 20, overflow: "hidden" }}>
                    <Image source={{ uri: item.image }} style={{ width: scaledWidth(50) - scale(25), height: scaledWidth(50) - scale(25) }} resizeMode="cover" />
                </View>
                <View style={{
                    marginTop: scale(4), alignSelf: "stretch", alignItems: "center", justifyContent: "center", backgroundColor: "rgba(46, 124, 190, 0.1)",
                    borderRadius: 15, paddingVertical: scale(6), paddingHorizontal: scale(10), flex: 1
                }}>
                    <Text bold size={6} style={{ lineHeight: lineScale(8), textAlign: 'center' }} numberOfLines={2}>{typeof item.name === 'object' ? rtl ? item.name.ar : item.name.en : item.name}</Text>
                </View>
            </TouchableOpacity>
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
                />
            </View>
        </View>
    );
}

export default Category;