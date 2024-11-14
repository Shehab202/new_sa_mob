import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Linking, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, Input, LottieLoading, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';

const Category = (props) => {
    const { t } = useTranslation();
    const { name, id } = props.route.params ?? {};
    const { rtl } = useSelector((state) => ({
        rtl: state.lang.rtl,
    }))

    const [data, setData] = useState(
        [
            { id: 1, image: require("../../Assets/tmp/cat5.png"), name: { ar: "تويوتا مستعملة مضمونة", en: "Guaranteed used Toyota" } },
            { id: 2, image: require("../../Assets/tmp/cat8.png"), name: { ar: "أقوى عروض التوفير للسيارات المستعملة", en: "Best saving deals for used cars" } },
            { id: 3, image: require("../../Assets/tmp/cat6.png"), name: { ar: "تصفية على السيارات المستعملة", en: "Sale on used cars" } },
            { id: 4, image: require("../../Assets/tmp/cat7.png"), name: { ar: "سيارات بضمان أقل سعر", en: "Cars with lowest price guarantee" } },
            { id: 5, image: require("../../Assets/tmp/cat4.png"), name: { ar: "عرض على سيارات جيلي الجديدة", en: "Offer on new Geely cars" } },
            { id: 6, image: require("../../Assets/tmp/cat1.png"), name: { ar: "سيارات مستعملة بأفضل سعر", en: "Used cars with best price" } },
            { id: 7, image: require("../../Assets/tmp/cat2.png"), name: { ar: "سيارات مستعملة - ممشى قليل", en: "Used cars - low mileage" } },
            { id: 8, image: require("../../Assets/tmp/cat3.png"), name: { ar: "سيارات فورد F150", en: "Ford F150 cars" } },
        ]
    );
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // loadData();
    }, []);

    const loadData = () => {
        // setLoading(true);
        // getBranchesApi({ limit: 100 }).then(res => {
        //     setData(res.data);
        //     // console.log("RESULT BRANCHES:::: ", res.data);
        //     setLoading(false);
        // }).catch(error => {
        //     setLoading(false);
        //     ShowMessage(t('error'), 'fail');
        // })
    }

    const Row = (item) => {
        return (
            <TouchableOpacity activeOpacity={0.8} onPress={() => {
                props.navigation.navigate("Search", { name: name, bannerImage: require('../../Assets/tmp/banner.png') });
            }} style={{
                alignItems: 'center', justifyContent: 'center', alignSelf: "stretch", flex: 1, marginBottom: scale(14), 
                marginHorizontal: scale(5),
            }}>
                {/* <Image source={{ uri: `${API_ENDPOINT}${item.image}` }} equalSize={11} resizeMode="contain" /> */}
                <View style={{ borderRadius: 20, overflow: "hidden" }}>
                    <Image source={item.image} style={{ width: scaledWidth(50) - scale(25), height: scaledWidth(50) - scale(25) }} resizeMode="cover" />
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
                    data={data} keyExtractor={(item) => item.id}
                    ListEmptyComponent={loading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noResultsFound')} />}
                    renderItem={({ item }) => Row(item)} numColumns={2}
                />
            </View>
        </View>
    );
}

export default Category;