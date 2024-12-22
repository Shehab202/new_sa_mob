import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ImageBackground, RefreshControl, ScrollView, TouchableOpacity, View, Linking, Alert } from 'react-native';
import { Header, Icon, Image, Text, Swiper as CSwiper } from '../../../Components';
import { TabButton } from '../../../Navigation/TabButton';
import colors from '../../../Utils/colors';
import Swiper from 'react-native-swiper';
import { useSelector } from 'react-redux';
import { API_ENDPOINT } from '../../../configs';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import defaultStyles from '../../../Utils/defaultStyles';
import Images from '../../../Assets/Images';
import BenefitsList from './BenefitsList';
import CarsInShipmentList from './CarsInShipmentList';
import { getAppFeaturesApi, getCarBrandsApi, getCategoriesApi, getProductsApi } from '../../../Utils/api';
import InteriorColorList from './InteriorColorList';
import CarBrandList from './CarBrandList';
import MostViewedList from './MostViewedList';
import NonSpecialList from './NonSpecialList';
import CategoryList from './CategoryList';

const Home = (props) => {
    const { t, i18n } = useTranslation();
    const { sliderData, homeList, token } = useSelector(state => ({
        sliderData: state.slider.sliderData,
        homeList: state.list.homeList,
        token: state.auth.token,
    }));
    const [categoriesList, setCategoriesList] = useState([]);
    const [benefits, setBenefits] = useState([]);
    const [shipmentCars, setShipmentCars] = useState([]);
    const [carBrands, setCarBrands] = useState([]);
    const [interiorColorCars, setInteriorColorCars] = useState([]);
    const [mostViewedCars, setMostViewedCars] = useState([]);
    const [nonSpecialList, setNonSpecialList] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleDeepLink = async () => {
        const link = await Linking.getInitialURL();

        if (link === null) {
            return;
        }

        // Alert.alert(link);
    }

    useEffect(() => {
        console.log("TOKEN::: ", token);
        handleDeepLink();
    }, []);

    useEffect(() => {
        getAllListsData();
    }, [homeList]);

    const getAllListsData = async () => {
        setLoading(true);
        const [categoriesRes, appFeaturesRes, shipmentCarsRes, interiorColorRes, mostViewedRes, carBrandsRes] = await Promise.all([
            getCategoriesApi({ showAtHome: true }), getAppFeaturesApi({}), getProductsApi({ limit: 7, inShipping: true }), getProductsApi({ interiorColorDeals: true, limit: 7 }),
        getProductsApi({ sort: "high_views", limit: 7 }), getCarBrandsApi({ limit: 7, showAtHome: true })]);
        console.log("SHIPMENT:::: ");
        if (categoriesRes && categoriesRes.data) {
            setCategoriesList(categoriesRes.data);
        }
        if (appFeaturesRes && appFeaturesRes.data) {
            setBenefits(appFeaturesRes.data);
        }
        if (shipmentCarsRes && shipmentCarsRes.data) {
            setShipmentCars(shipmentCarsRes.data);
        }
        if (interiorColorRes && interiorColorRes.data) {
            setInteriorColorCars(interiorColorRes.data);
        }
        if (mostViewedRes && mostViewedRes.data) {
            setMostViewedCars(mostViewedRes.data);
        }
        if (carBrandsRes && carBrandsRes.data) {
            console.log("BRANDS:::: ", carBrandsRes)
            setCarBrands(carBrandsRes.data);
        }
        setNonSpecialList([
            { id: 1, image: require("../../../Assets/tmp/cat5.png"), name: { ar: "تويوتا مستعملة مضمونة", en: "Guaranteed used Toyota" } },
            { id: 2, image: require("../../../Assets/tmp/cat8.png"), name: { ar: "أقوى عروض التوفير للسيارات المستعملة", en: "Best saving deals for used cars" } },
            { id: 3, image: require("../../../Assets/tmp/cat6.png"), name: { ar: "تصفية على السيارات المستعملة", en: "Sale on used cars" } },
            { id: 4, image: require("../../../Assets/tmp/cat7.png"), name: { ar: "سيارات بضمان أقل سعر", en: "Cars with lowest price guarantee" } },
            { id: 5, image: require("../../../Assets/tmp/cat4.png"), name: { ar: "عرض على سيارات جيلي الجديدة", en: "Offer on new Geely cars" } },
        ])
        setLoading(false);
    }

    const renderSwiperData = () => {
        if (!sliderData || sliderData.length === 0) {
            return;
        }

        return (
            <CSwiper data={sliderData} height={22} itemStyle={{ borderRadius: 15, marginHorizontal: scale(20) }} />
        );
    }

    const renderContactCircleButton = () => {
        return (
            <TouchableOpacity activeOpacity={0.8} style={{
                alignItems: 'center', justifyContent: 'center', position: 'absolute', bottom: scaledHeight(3), zIndex: 501,
                right: scale(20), backgroundColor: colors.statusBarPrimary, borderWidth: 1, borderColor: "white", ...defaultStyles.circle(13)
            }} onPress={() => {
                props.navigation.navigate('HomeContactModal');
            }}>
                <Image source={Images.contactFloat} equalSize={8} resizeMode="contain" />
            </TouchableOpacity>
        );
    }

    const renderAdSwiper = () => {
        if (!sliderData || sliderData.length === 0) {
            return;
        }
        let _data = sliderData.map((item, index) => {
            return (
                <TouchableOpacity key={item.id} activeOpacity={0.8} onPress={() => {

                }}>
                    <Image source={{ uri: `${item.image}` }} resizeMode="cover" height={18} style={{ alignSelf: "stretch", borderRadius: 10, overflow: "hidden" }} />
                </TouchableOpacity>
            );
        });

        return (
            <View style={{
                marginHorizontal: scale(20), marginTop: scale(10), backgroundColor: "rgba(46, 124, 190, 0.18)", borderRadius: 20,
                alignItems: 'center', justifyContent: 'center', alignSelf: 'stretch', paddingTop: scale(2)
            }}>
                <Text color={colors.textSecondary} bold size={6} style={{ marginBottom: scale(4) }}>{t('benefitsToBuy')}</Text>
                {/* <Swiper style={{ overflow: "hidden" }} height={scaledHeight(18)} loop={true} autoplay={true} showsPagination={false} scrollEnabled={true}>
                    {_data}
                </Swiper> */}
                <CSwiper data={sliderData} height={18} itemStyle={{ borderRadius: 15, marginHorizontal: scale(20) }} hidePagination overrideResizeMode="stretch" />
            </View>
        );
    }

    const renderExtraServices = () => {
        return (
            <View style={{
                alignSelf: 'stretch', backgroundColor: "#EBEBEB", borderRadius: 20,
                marginTop: scale(14), paddingHorizontal: scale(20),
                paddingBottom: scale(10), paddingTop: scale(10)
            }}>
                <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{t('extraServices')}</Text>
                <View style={{ flexDirection: 'row', alignSelf: 'stretch', justifyContent: "space-between", paddingTop: scale(6) }}>
                    <TouchableOpacity activeOpacity={0.8} onPress={() => {
                        props.navigation.navigate('ServiceUnavailableModal');
                    }} style={{ alignSelf: "stretch", alignItems: "center" }}>
                        <Image source={Images.accessories} equalSize={18} resizeMode="contain" />
                        <Text size={6}>{t('ACCESSORIES')}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} onPress={() => {
                        props.navigation.navigate('ServiceUnavailableModal');
                    }} style={{ alignSelf: "stretch", alignItems: "center" }}>
                        <Image source={Images.spareParts} equalSize={18} resizeMode="contain" />
                        <Text size={6}>{t('SPARE_PARTS')}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} onPress={() => {
                        props.navigation.navigate('ServiceUnavailableModal');
                    }} style={{ alignSelf: "stretch", alignItems: "center" }}>
                        <Image source={Images.maintenance} equalSize={18} resizeMode="contain" />
                        <Text size={6}>{t('MAINTENANCE')}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} onPress={() => {
                        props.navigation.navigate('ServiceUnavailableModal');
                    }} style={{ alignSelf: "stretch", alignItems: "center" }}>
                        <Image source={Images.carWash} equalSize={18} resizeMode="contain" />
                        <Text size={6}>{t('WASH_POLISH_PROTECT')}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header imgBig noBack search fixed notif />
            <ScrollView style={{ flex: 1, backgroundColor: colors.statusBarPrimary }} showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }} bounces={false}
                refreshControl={<RefreshControl refreshing={loading} onRefresh={() => getAllListsData()} />}>
                {renderSwiperData()}

                <View style={{ flex: 1, flexGrow: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, marginTop: scale(6), paddingBottom: scale(20) }}>
                    <View style={{ flex: 1, backgroundColor: "white", alignSelf: 'stretch', borderTopLeftRadius: 20, borderTopRightRadius: 20 }}>

                        {/* <View style={{ flexDirection: 'row', alignItems: "center", paddingHorizontal: scale(20), marginTop: scale(8) }}>
                            <ImageBackground source={Images.carsInShow} style={{ flex: 1, height: scaledHeight(15), borderRadius: 20, overflow: "hidden" }} resizeMode="stretch">
                                <TouchableOpacity activeOpacity={0.8} onPress={() => { props.navigation.navigate('Search', { type: "CARS_FOR_SALE", name: t('CARS_FOR_SALE') }) }} style={{ flex: 1, justifyContent: "flex-end", paddingHorizontal: scale(10), paddingBottom: scale(6) }}>
                                    <Text color="white" size={7} style={{ lineHeight: lineScale(8) }}>{t('CARS_FOR_SALE')}</Text>
                                </TouchableOpacity>
                            </ImageBackground>
                            <View style={{ paddingHorizontal: scale(4) }} />
                            <ImageBackground source={Images.carsImport} style={{ flex: 1, height: scaledHeight(15), borderRadius: 20, overflow: "hidden" }} resizeMode="stretch">
                                <TouchableOpacity activeOpacity={0.8} onPress={() => { props.navigation.navigate('Search', { type: "CARS_FOR_IMPORT", name: t('CARS_FOR_IMPORT') }) }} style={{ flex: 1, justifyContent: "flex-end", paddingHorizontal: scale(10), paddingBottom: scale(6) }}>
                                    <Text color="white" size={7} style={{ lineHeight: lineScale(8) }}>{t('CARS_FOR_IMPORT')}</Text>
                                </TouchableOpacity>
                            </ImageBackground>
                        </View> */}

                        <CategoryList data={categoriesList} />

                        <TouchableOpacity activeOpacity={0.8} style={{
                            alignSelf: "stretch", borderRadius: 20 + scale(5), paddingHorizontal: scale(5), marginTop: scale(8),
                            paddingVertical: scale(4), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                            backgroundColor: colors.statusBarPrimary, marginHorizontal: scale(20),
                        }} onPress={() => {
                            if (!token) {
                                props.navigation.navigate('LoginModal');
                                return;
                            }
                            props.navigation.navigate('VehicleRequestModal', { requestType: "SELL" });
                        }}>
                            <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(9.5) }}>
                                <Image source={Images.carRequest} equalSize={7} resizeMode="contain" />
                            </View>

                            <View style={{ flex: 1, paddingHorizontal: scale(10), justifyContent: "center" }}>
                                <Text size={7} color={"white"}>{t('carSell')}</Text>
                            </View>

                            {<Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={8} reverse style={{ paddingHorizontal: scale(10) }} />}
                        </TouchableOpacity>

                        <BenefitsList data={benefits} />
                        <CarsInShipmentList data={shipmentCars} />
                        <CarBrandList data={carBrands} />
                        <InteriorColorList data={interiorColorCars} />

                        <View style={{ alignSelf: 'stretch', marginTop: scale(12), borderTopColor: "#E9E9E9", borderTopWidth: 1, marginHorizontal: scale(20) }} />

                        {renderAdSwiper()}

                        {renderExtraServices()}

                        <MostViewedList data={mostViewedCars} />

                        <NonSpecialList data={nonSpecialList} />
                    </View>
                </View>
            </ScrollView>
            {renderContactCircleButton()}
        </View>
    );
}

export default Home;