import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ImageBackground, RefreshControl, ScrollView, TouchableOpacity, View, Linking, Alert, PlatformColor, Platform } from 'react-native';
import { Header, Icon, Image, Text, Swiper as CSwiper, Empty } from '../../../Components';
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
import { getAppFeaturesApi, getCarBrandsApi, getCategoriesApi, getProductsApi, getServiceCategories, getSpecialListApi } from '../../../Utils/api';
import InteriorColorList from './InteriorColorList';
import CarBrandList from './CarBrandList';
import MostViewedList from './MostViewedList';
import NonSpecialList from './NonSpecialList';
import CategoryList from './CategoryList';
import messaging from '@react-native-firebase/messaging';
import { displayNotification } from '../../../Utils/handleNotification';
import { goToRefrernce } from '../../../Utils/HelperFunctions';
import Stories from '../../Stories/Stories';
import { getAdsCategories } from '../../../Redux/slider';
import FastImage from 'react-native-fast-image';
import HomeVideo from './HomeVideo';
import ServicesList from './ServicesList';

const Home = (props) => {
    const { t, i18n } = useTranslation();
    const { sliderData, sliderBenefits, homeList, token, isConnected, company } = useSelector(state => ({
        sliderData: state.slider.sliderData,
        sliderBenefits: state.slider.sliderBenefits,
        homeList: state.list.homeList,
        token: state.auth.token,
        isConnected: state.network.isConnected,
        company: state.auth.company,
    }));
    const [categoriesList, setCategoriesList] = useState([]);
    const [benefits, setBenefits] = useState([]);
    const [shipmentCars, setShipmentCars] = useState([]);
    const [carBrands, setCarBrands] = useState([]);
    const [interiorColorCars, setInteriorColorCars] = useState([]);
    const [mostViewedCars, setMostViewedCars] = useState([]);
    const [nonSpecialList, setNonSpecialList] = useState([]);
    const [serviceCategsList, setServiceCategsList] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        console.log("TOKEN::: ", token);
        messaging().onMessage(displayNotification);
        messaging().setBackgroundMessageHandler(displayNotification);
    }, []);

    useEffect(() => {
        if (isConnected) {
            getAllListsData();
        }
        else if (!isConnected) {
            setLoading(false);
        }
    }, [homeList, isConnected]);

    const getAllListsData = async () => {
        try {
            setLoading(true);
            getAdsCategories();
            const [categoriesRes, appFeaturesRes, shipmentCarsRes, interiorColorRes, mostViewedRes, carBrandsRes, specialListRes, serviceCategsRes] = await Promise.all([
                getCategoriesApi({ showAtHome: true }), getAppFeaturesApi({ type: "IMPORT" }), getProductsApi({ limit: 7, inShipping: true }), getProductsApi({ interiorColorDeals: true, limit: 7 }),
                getProductsApi({ sort: "high_views", limit: 7 }), getCarBrandsApi({ limit: 10, showAtHome: true }), getSpecialListApi({ limit: 7 }), getServiceCategories({})]);
            console.log("SHIPMENT:::: ", categoriesRes.data);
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
            if (specialListRes && specialListRes.data) {
                setNonSpecialList(specialListRes.data);
            }
            if (serviceCategsRes && serviceCategsRes.data) {
                setServiceCategsList(serviceCategsRes.data);
            }
            setLoading(false);
        }
        catch (error) {
            console.log("ERROR::: ", error);
            setLoading(false);
        }
    }

    const renderSwiperData = () => {
        if (!sliderData || sliderData.length === 0) {
            return;
        }

        return (
            <CSwiper data={sliderData} deepPath={true} height={22} itemStyle={{ borderRadius: 15, marginHorizontal: scale(20) }} onItemPressed={(item) => goToRefrernce(item, props.navigation)} />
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
                <FastImage source={Images.contactFloat} style={{ width: scaledWidth(8), height: scaledWidth(8) }} resizeMode="contain" />
            </TouchableOpacity>
        );
    }

    const renderAdSwiper = () => {
        if (!sliderBenefits || sliderBenefits.length === 0) {
            return;
        }
        // let _data = sliderBenefits.map((item, index) => {
        //     return (
        //         <TouchableOpacity key={item.id} activeOpacity={0.8} disabled={!item.referenceType || item?.referenceType.id === "NONE"} onPress={() => {
        //             goToRefrernce(item, navigation);
        //         }}>
        //             <FastImage source={{ uri: `${item.image}` }} resizeMode="cover" style={{ alignSelf: "stretch", height: scaledHeight(18), borderRadius: 10, overflow: "hidden" }} defaultSource={Images.logoDefaultSmall} />
        //         </TouchableOpacity>
        //     );
        // });

        return (
            <View style={{
                marginHorizontal: scale(20), marginTop: scale(10), backgroundColor: "rgba(46, 124, 190, 0.18)", borderRadius: 20,
                alignItems: 'center', justifyContent: 'center', alignSelf: 'stretch', paddingTop: scale(2)
            }}>
                <Text color={colors.textSecondary} bold size={6} style={{ marginBottom: scale(4) }}>{t('benefitsToBuy')}</Text>
                {/* <Swiper style={{ overflow: "hidden" }} height={scaledHeight(18)} loop={true} autoplay={true} showsPagination={false} scrollEnabled={true}>
                    {_data}
                </Swiper> */}
                <CSwiper data={sliderBenefits} useNativeImage deepPath={true} overrideWidth={90} height={18} itemStyle={{ borderRadius: 15, marginHorizontal: scale(20) }}
                    hidePagination overrideResizeMode="stretch" onItemPressed={(item) => goToRefrernce(item, props.navigation)} />
            </View>
        );
    }

    const renderRequestVehicleBuy = () => {
        return (
            <TouchableOpacity activeOpacity={0.8} style={{
                alignSelf: "stretch", borderRadius: 20 + scale(5), paddingHorizontal: scale(5), marginTop: scale(10),
                paddingVertical: scale(4), flexDirection: 'row', alignItems: "center", justifyContent: "space-between",
                backgroundColor: colors.statusBarPrimary, marginHorizontal: scale(20),
            }} onPress={() => {
                if (!token) {
                    props.navigation.navigate('LoginModal');
                    return;
                }
                props.navigation.navigate('VehicleRequestModal', { requestType: "SELL" });
                // props.navigation.navigate('WelcomeModal');
            }}>
                <View style={{ backgroundColor: "white", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(9.5) }}>
                    <FastImage source={Images.carRequest} style={{ width: scaledWidth(7), height: scaledWidth(7) }} resizeMode="contain" />
                </View>

                <View style={{ flex: 1, paddingHorizontal: scale(10), justifyContent: "center" }}>
                    <Text size={7} color={"white"} style={{ lineHeight: lineScale(10) }}>{t('carSell')}</Text>
                </View>

                {<Icon name="arrow-back-ios" type="MaterialIcons" color={colors.textSecondary} size={8} reverse style={{ paddingHorizontal: scale(10) }} />}
            </TouchableOpacity>
        );
    }

    const renderHomeVideo = () => {
        if (loading) return;
        if (company && company.mobileVideo) {
            return <HomeVideo videoUrl={company.mobileVideo} />
        }
    }

    if (!isConnected && categoriesList.length === 0 && benefits.length === 0 && shipmentCars.length === 0 && interiorColorCars.length === 0
        && mostViewedCars.length === 0 && carBrands.length === 0 && nonSpecialList.length === 0 && serviceCategsList.length === 0) {
        return (
            <View style={{
                flex: 1, backgroundColor: colors.statusBarPrimary
            }}>
                <Header imgBig noBack search fixed notif />
                <View style={{ flex: 1, flexGrow: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, marginTop: scale(6), paddingBottom: scale(20) }}>
                    <Empty />
                </View>
            </View>
        );
    }

    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header imgBig noBack search fixed notif />
            <ScrollView style={{ flex: 1, backgroundColor: Platform.OS === 'ios' ? "white" : colors.statusBarPrimary }} showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}
                refreshControl={!isConnected ? null : <RefreshControl refreshing={loading} tintColor={"white"} style={Platform.OS === 'ios' ? { backgroundColor: colors.statusBarPrimary } : {}} onRefresh={() => getAllListsData()} />}>
                <View style={{ flex: 1, flexGrow: 1, backgroundColor: colors.statusBarPrimary }}>
                    {renderSwiperData()}

                    <View style={{ flex: 1, flexGrow: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, marginTop: scale(6), paddingBottom: scale(20) }}>
                        <Stories />
                        <View style={{ flex: 1, backgroundColor: "white", alignSelf: 'stretch', borderTopLeftRadius: 20, borderTopRightRadius: 20 }}>

                            <CategoryList data={categoriesList} />

                            {renderHomeVideo()}

                            <BenefitsList data={benefits} />
                            <CarsInShipmentList data={shipmentCars} />
                            <CarBrandList data={carBrands} />
                            <InteriorColorList data={interiorColorCars} />

                            <View style={{ alignSelf: 'stretch', marginTop: scale(12), borderTopColor: "#E9E9E9", borderTopWidth: 1, marginHorizontal: scale(20) }} />

                            {renderAdSwiper()}

                            {renderRequestVehicleBuy()}

                            <ServicesList data={serviceCategsList} />

                            <MostViewedList data={mostViewedCars} />

                            <NonSpecialList data={nonSpecialList} />
                        </View>
                    </View>
                </View>
            </ScrollView>
            {renderContactCircleButton()}
        </View>
    );
}

export default Home;