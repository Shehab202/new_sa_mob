import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, ActivityIndicator, Linking, Animated } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { addFavoriteApi, addSubscriptionApi, deleteSubscriptionApi, getProductDetailsApi, getProductsApi, markAsViewedApi } from '../../Utils/api';
import { API_ENDPOINT } from '../../configs';
import ProductSlider from './ProductSlider';
import ShareDetails from './ShareDetails';
import ProductSpecs from './ProductSpecs';
import SimilarProducts from './SimilarProducts';
import CarProductItem from '../../Components/CarProductItem';
import { refresh } from '../../Redux/list';
import ShowMessage from '../../Utils/ShowMessage';
import { handleAddToCart, modifyCart } from '../../Redux/cart';
import ProductVideo from './ProductVideo';
import { StackActions } from '@react-navigation/native';
import { parseNum } from '../../Utils/HelperFunctions';
import FastImage from 'react-native-fast-image';
import { cdnImage } from '../../Utils/HelperFunctions';
import CategoryRow from './CategoryRow';
import ProductSpecsTwo from './ProductSpecsTwo';
import ProductWarranty from './ProductWarranty';

const ProductDetails = (props) => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const { id, subPage } = props.route.params || {};
    const { user, token, rtl, oldVersion, isConnected, company } = useSelector((state) => ({
        user: state.auth.user,
        token: state.auth.token,
        rtl: state.lang.rtl,
        oldVersion: state.network.oldVersion,
        isConnected: state.network.isConnected,
        company: state.auth.company,
    }));
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState();
    const [data, setData] = useState();
    const [similarData, setSimilarData] = useState();
    const [loadingSub, setLoadingSub] = useState(false);
    const [isSubbed, setIsSubbed] = useState(false);
    const [isViewStuck, setIsViewStuck] = useState(false);

    const viewabilityConfig = {
        waitForInteraction: true,
        viewAreaCoveragePercentThreshold: 50
    }

    const STICKY_HEADER_INDEX = 9;

    const tabs = [
        { id: 1, name: t('details'), image: Images.detailsTab }, { id: 2, name: t('additionalSpecs'), image: Images.specsTab },
        { id: 3, name: t('warranty'), image: Images.warrantyTab },
        // { id: 4, name: t('Description'), image: Images.descriptionTab },
        // { id: 5, name: t('inspection'), image: Images.reportTab }
    ];
    const [choice, setChoice] = useState({ id: 1, name: t('details'), image: Images.detailsTab });

    const opacityAnim = useRef(new Animated.Value(0)).current;
    const heightAnim = useRef(new Animated.Value(0)).current;
    const catRef = useRef();
    const listRef = useRef();
    const waitStateRef = useRef();

    useEffect(() => {
        if (oldVersion) {
            props.navigation.dispatch(
                StackActions.replace("UpdateNeeded")
            );
            return;
        }
        getProductDetails();
    }, []);

    useEffect(() => {
        startAnimation();
    }, [isViewStuck]);

    const startAnimation = () => {
        Animated.timing(opacityAnim, {
            toValue: isViewStuck ? 1 : 0,
            duration: 250,
            useNativeDriver: false,
        }).start();
        Animated.timing(heightAnim, {
            toValue: isViewStuck ? scaledHeight(10) : 0,
            duration: 250,
            useNativeDriver: false,
        }).start();
    }

    const markAsViewed = (id) => {
        if (token) {
            markAsViewedApi(id);
        }
    }

    const getProductDetails = () => {
        setLoading(true);
        getProductDetailsApi(id, user ? { userId: user.id } : {}).then(res => {
            setData(res.data);
            getSimilarProducts(res.data.brand);
            setIsSubbed(res.data.followOffers);
            setIsViewStuck(false);
            setLoading(false);
            markAsViewed(id);
            console.log("RES:::: ", res.data);
        }).catch(error => {
            console.log("ERROR::: ", error);
            setError("error");
            setLoading(false);
        });
    }

    const getSimilarProducts = (brand) => {
        getProductsApi({ similar: id, limit: 10, active: true }).then(res => {
            setSimilarData(res.data);
        }).catch(error => {

        })
    }

    const addRemoveSubscription = (subbed) => {
        if (!user.id) {
            props.navigation.navigate('LoginModal');
            return;
        }
        setLoadingSub(true);
        if (!subbed) {
            deleteSubscriptionApi(data.id).then(res => {
                setLoadingSub(false);
                setIsSubbed(false);
                dispatch(refresh(['subList', 'favList', 'homeList', 'searchList']));
                ShowMessage(t('followOfferCanceled'), 'success');
                if (subPage) {
                    props.navigation.pop();
                }
            }).catch(error => {
                setLoadingSub(false);
                ShowMessage(error, 'fail')
            });
        }
        else {
            addSubscriptionApi(data.id).then(res => {
                setLoadingSub(false);
                setIsSubbed(true);
                dispatch(refresh(['subList', 'favList', 'homeList', 'searchList']));
                ShowMessage(t('followSuccess'), 'success');
            }).catch(error => {
                setLoadingSub(false);
                ShowMessage(error, 'fail')
            });
        }
    }

    const handleCartOptions = async () => {
        handleAddToCart(data);
    }

    const lang = () => {
        return rtl ? "ar" : "en";
    }

    const listenerIsViewStuck = (viewableItems, changed) => {
        console.log("VIEABLE ITEMS:::: ", viewableItems);
        console.log("CHANGEDD::: ", changed);
        // if specs view is the only showing then sticky header is stuck
        if (viewableItems.length === 1 && changed.length === 1 && viewableItems[0].item === 'specs' && changed[0].item === 'specs') {
            console.log("VIEW IS STUCK:::"); 
            setIsViewStuck(true);
        }
        // if list has scrolled quickly and now displaying views after the sticky header then sticky header should be stuck
        if (viewableItems.find(x => x.item === "similar" || x.item === "specsTwo" || x.item === "specs") && !isViewStuck) {
            console.log("VIEW IS STUCK:::"); 
            setIsViewStuck(true);
        }
        // if view window was displaying specs view and now it is not then sticky header is no longer stuck
        if (viewableItems.length === 0 && changed.length === 1 && changed[0].item === 'specs') {
            console.log("VIEW UNSTUCK:::"); 
            setIsViewStuck(false);
        }
        // if list has scrolled fast and now displaying items before sticky header then sticky header no longer should be stuck
        if (viewableItems.find(x => x.item === "info" || x.item === "colors") && isViewStuck) {
            console.log("VIEW UNSTUCK:::"); 
            setIsViewStuck(false);
        }
    }

    const handleitemSnap = (viewableItems, changed) => {
        if (viewableItems.length > 0 && viewableItems.find(x => x.item === "specs" || x.item === "specsTwo" || x.item === "warranty")) {
            let currentItem = viewableItems[0].item;
            if (catRef.current) {
                waitStateRef.current = currentItem === "specs" ? tabs[0] : currentItem === "specsTwo" ? tabs[1] : currentItem === "warranty" ? tabs[2] : tabs[0];
                catRef.current.scrollToIndex({
                    index: currentItem === "specs" ? 0 : currentItem === "specsTwo" ? 1 : currentItem === "warranty" ? 2 : 0,
                    animated: true,
                    viewOffset: 0,
                    viewPosition: 0.5
                });
                setTimeout(() => {
                    setChoice(waitStateRef.current);
                }, 250);
            }
        }
    }

    const renderIncExMessage = () => {
        if (data.include) {
            return (
                <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(8), marginBottom: scale(4) }}>
                    {typeof data.include.name === 'object' ? rtl ? data.include.name.ar : data.include.name.en : data.include.name}
                </Text>
            );
        }
    };

    const renderBorderedView = (fromHeader = false) => {
        return (
            <View style={{ alignSelf: 'stretch', backgroundColor: "black", height: scaledHeight(Platform.OS === 'ios' ? fromHeader ? 2 : 1.2 : 1.8) }}>
                <View style={{ flex: 1, alignSelf: 'stretch', backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20 }} />
            </View>
        );
    }

    const renderInfo = () => {
        return (
            <View style={{ alignSelf: 'stretch', paddingHorizontal: scale(20) }}>
                <View style={{ flex: 1, }}>
                    <Text bold size={8} style={{ lineHeight: lineScale(10) }}>{typeof data.name === 'object' ? data.name[lang()] : data.name}</Text>
                    <Text size={6} color={colors.textTriary} style={{ lineHeight: lineScale(8), paddingTop: scale(2) }}>{`${t('adNo')}: ${data.advNumber}`}</Text>
                    <View style={{ flexDirection: 'row', alignItems: "center" }}>
                        <Text color={colors.textSecondary} size={8} bold style={{ lineHeight: lineScale(11) }}><Text color={colors.textSecondary} size={9.2} currency>{"SAR"}</Text>{` ${parseNum.format(parseInt(data.hasOffer ? data.priceAfterOffer : data.priceExchange))}`}</Text>
                        {data.hasOffer ? <Text color={colors.textTriary} size={6.5} style={{ paddingHorizontal: scale(5), lineHeight: lineScale(9.5), textDecorationLine: 'line-through' }}><Text color={colors.textTriary} size={7.2} currency>{"SAR"}</Text>{` ${parseNum.format(parseInt(data.priceExchange))}`}</Text> : null}
                    </View>
                    {renderIncExMessage()}
                </View>
            </View>
        );
    }

    const renderShipmentInfo = () => {
        if (data.location && data.location.categoryType.id === "CARS_FOR_IMPORT" && data.location.type.id !== 'COUNTRY') {
            return (
                <View style={{ paddingHorizontal: scale(20), backgroundColor: "rgba(46, 124, 190, 0.15)", flexDirection: 'row', paddingVertical: scale(10) }}>
                    <Image source={{ uri: `${data.location.image}` }} equalSize={5.5} resizeMode="contain" />
                    <Text size={6.5} style={{ lineHeight: lineScale(8.5), paddingHorizontal: scale(4) }}>{data.location.name}</Text>
                    <TouchableOpacity activeOpacity={0.8} onPress={() => {
                        props.navigation.navigate('ShipmentModal', { location: data.location });
                    }}>
                        <Image source={Images.info2} equalSize={5.5} resizeMode="contain" />
                    </TouchableOpacity>
                </View>
            );
        }
    }

    const renderInstallment = () => {
        if (data.includeInstallments) {
            return (
                <View style={{ borderTopWidth: 1, borderColor: "#E9E9E9", marginTop: scale(6), paddingTop: scale(6), paddingBottom: scale(4), flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20) }}>
                    <Image source={Images.calendar} equalSize={7} resizeMode="contain" />
                    <Text size={6.5} style={{ lineHeight: lineScale(8.5), paddingHorizontal: scale(4) }}>{t('installmentService')}</Text>
                    <TouchableOpacity activeOpacity={0.8} onPress={() => {
                        props.navigation.navigate('InstallmentModal');
                    }}>
                        <Image source={Images.info2} equalSize={5.5} resizeMode="contain" />
                    </TouchableOpacity>
                </View>
            );
        }
    }

    const renderColors = () => {
        return (
            <View style={{
                borderTopWidth: 1, borderBottomWidth: 1, borderColor: "#E9E9E9", paddingTop: scale(8), paddingBottom: scale(10),
                flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20),
            }}>
                {data.exteriorColor && data.exteriorColor.code ? <View style={{ alignSelf: 'stretch' }}>
                    <Text bold size={7.5} style={{ lineHeight: lineScale(9.5) }}>{t('extColor')}</Text>
                    <View style={{ marginTop: scale(4), borderWidth: 1, borderColor: "#E9E9E9", width: scaledWidth(14), borderRadius: 10, overflow: "hidden", height: scaledHeight(3.5), backgroundColor: `${data.exteriorColor.code.includes('#') ? '' : '#'}${data.exteriorColor.code}` }} />
                </View> : null}

                {data.interiorColor && (data.interiorColor.code || data.interiorColor.code2) ? <View style={{ alignSelf: "stretch", borderRightWidth: 1, borderColor: "#E9E9E9", marginHorizontal: scale(16), marginVertical: scale(2) }} /> : null}

                {data.interiorColor && (data.interiorColor.code || data.interiorColor.code2) ? <View style={{ alignSelf: 'stretch' }}>
                    <Text bold size={7.5} style={{ lineHeight: lineScale(9.5) }}>{t('inColor')}</Text>
                    <View style={{ borderWidth: 1, borderColor: "#E9E9E9", marginTop: scale(4), width: scaledWidth(14), borderRadius: 10, overflow: "hidden", flexDirection: "row", height: scaledHeight(3.5) }}>
                        {data.interiorColor.code ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${data.interiorColor.code.includes('#') ? '' : '#'}${data.interiorColor.code}` }} /> : null}
                        <View style={{ borderRightWidth: 2, borderRightColor: "white", backgroundColor: "white" }} />
                        {data.interiorColor.code2 ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${data.interiorColor.code2.includes('#') ? '' : '#'}${data.interiorColor.code2}` }} /> : null}
                    </View>
                </View> : null}
            </View>
        );
    }

    const renderAddonsTitle = () => {
        if (data.addons && data.addons.length > 0) {
            return (
                <View style={{
                    borderBottomWidth: 1, borderColor: "#E9E9E9", paddingTop: scale(6), paddingBottom: scale(8),
                    flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20)
                }}>
                    <TouchableOpacity activeOpacity={0.8} style={{ marginHorizontal: scale(2) }} onPress={() => {
                        props.navigation.navigate('AddonsModal', {
                            car: data, unavailable: subPage || data.status && data.status.id !== 'AVAILABLE', onConfirm: (addons) => {
                                props.navigation.pop();
                                handleAddToCart(data, addons);
                            }
                        });
                    }}>
                        <Text size={7} bold line color={colors.textSecondary}>{t('addons1')}</Text>
                    </TouchableOpacity>
                </View>
            );
        }
    }

    const renderTrackOffers = () => {
        return (
            <View style={{ paddingTop: scale(10), marginHorizontal: scale(20) }}>
                <View style={{ borderWidth: 1, borderColor: "#D8D8D8", borderRadius: 20, paddingHorizontal: scale(8), paddingVertical: scale(7), flexDirection: 'row', alignItems: 'center' }}>
                    <Switch disabled={loadingSub} reducedSize onPress={() => {
                        addRemoveSubscription(!isSubbed);
                    }} active={isSubbed} />
                    {loadingSub ? <View style={{ flex: 1, alignItems: 'center', justifyContent: "center", marginEnd: scale(20) }}> <ActivityIndicator color={colors.textSecondary} /> </View>
                        : <Text size={6.5} color={colors.textTriary} style={{ paddingHorizontal: scale(6), lineHeight: lineScale(8.5) }}>{subPage ? t('stopTrackingOffer') : t('sendOtherOffers')}</Text>}
                </View>
            </View>
        );
    }

    const renderStickyHeader = () => {
        // if (!isViewStuck) return;
        return (
            <Animated.View style={[{ alignSelf: 'stretch', backgroundColor: "black" }, { opacity: opacityAnim, height: heightAnim }]}>
                <View style={{ flexDirection: 'row', marginHorizontal: scale(20), alignItems: 'center', paddingBottom: scale(8) }}>
                    <FastImage source={{ uri: cdnImage(`${data.image}`, 80, scaledWidth(24)), priority: FastImage.priority.high }}
                        style={{ borderWidth: 1, borderColor: "white", borderRadius: 10, width: scaledWidth(24), height: scaledHeight(7.5) }} />
                    <View style={{ flex: 1, paddingStart: scale(6), justifyContent: 'center' }}>
                        <Text color="white" bold size={6.5} style={{ lineHeight: lineScale(8.5) }}>{typeof data.name === 'object' ? data.name[lang()] : data.name}</Text>
                        <View style={{ flexDirection: 'row', alignItems: "center" }}>
                            <Text color={colors.textSecondary} size={6.5} bold style={{ lineHeight: lineScale(8.5) }}><Text color={colors.textSecondary} size={8.2} currency>{"SAR"}</Text>{` ${parseNum.format(parseInt(data.hasOffer ? data.priceAfterOffer : data.priceExchange))}`}</Text>
                            {data.hasOffer ? <Text color={colors.textTriary} size={6} style={{ paddingHorizontal: scale(5), lineHeight: lineScale(8.5), textDecorationLine: 'line-through' }}><Text color={colors.textTriary} size={6.5} currency>{"SAR"}</Text>{` ${parseNum.format(parseInt(data.priceExchange))}`}</Text> : null}
                        </View>
                    </View>
                </View>
                {isViewStuck ? renderBorderedView(true) : null}
            </Animated.View>
        );
    }

    const renderDetailsListHeader = () => {
        return (
            <View style={{ alignSelf: 'stretch', backgroundColor: 'white' }}>
                <View style={{ alignSelf: 'stretch', borderTopWidth: 1, marginHorizontal: scale(20), borderColor: "#E9E9E9" }} />
                <FlatList data={tabs} horizontal showsHorizontalScrollIndicator={false} keyExtractor={(item) => item.id} ref={catRef}
                    contentContainerStyle={{ paddingStart: scale(20), paddingEnd: scale(20), paddingVertical: scale(8) }}
                    renderItem={({ item }) => <CategoryRow item={item} activeId={choice} setActive={(_item) => {
                        setChoice(item);
                        if (catRef.current) {
                            catRef.current.scrollToIndex({
                                index: item.id - 1,
                                animated: true,
                                viewOffset: 0,
                                viewPosition: 0.5
                            });
                        }
                        if (listRef.current) {
                            setIsViewStuck(true);
                            console.log("VIEW IS STUCK:::");
                            listRef.current.scrollToIndex({
                                index: item.id === 1 ? 10 : item.id === 2 ? 11 : item.id === 3 ? 12 : 12,
                                animated: true,
                                viewOffset: 50,
                                viewPosition: 0
                            });
                        }
                    }} />} ItemSeparatorComponent={<View style={{ marginHorizontal: scale(2) }} />} />
                <View style={{ alignSelf: 'stretch', borderBottomWidth: 1, marginHorizontal: scale(20), borderColor: "#E9E9E9" }} />
            </View>
        );
    }

    const renderAction = () => {
        return (
            <>
                {subPage || data.status && data.status.id !== 'AVAILABLE' ? null : <Button title={t('orderNow')} size={7.5} color="white" elevation={2} backgroundColor={colors.buttonPrimary} radius={20}
                    style={{ flex: 1, paddingVertical: 0, borderWidth: 0, paddingTop: scale(4), paddingBottom: scale(6) }} onPress={() => {
                        handleCartOptions();
                    }} />}
                {subPage || data.status && data.status.id !== 'AVAILABLE' ? null : <View style={{ marginHorizontal: scale(4) }} />}

                <TouchableOpacity activeOpacity={0.8} style={{
                    flex: 1, backgroundColor: "#4CC855", borderRadius: scale(20) + scale(3), flexDirection: 'row', alignItems: 'center',
                    paddingHorizontal: scale(4), paddingVertical: scale(3)
                }} onPress={() => {
                    if (company.contactUs && company.contactUs.whatsapp) {
                        Linking.openURL(`whatsapp://send?phone=${company.contactUs.whatsapp}`);
                    }
                }}>
                    <View style={{ backgroundColor: 'white', alignItems: 'center', justifyContent: 'center', ...defaultStyles.circle(9) }}>
                        <Image source={Images.reserveGif} equalSize={6} />
                    </View>
                    <Text color="white" size={7.5} style={{ lineHeight: lineScale(11), paddingHorizontal: scale(6) }}>{t('contactToReserve')}</Text>
                </TouchableOpacity>
            </>
        );
    }

    const renderView = (item) => {
        if (item === 'slider') return <ProductSlider status={data.status} images={Array.isArray(data.slider) && data.slider.length > 0 ? data.slider : []} />;
        if (item === "borderedView") return renderBorderedView();
        if (item === "info") return renderInfo();
        if (item === "installment") return renderInstallment();
        if (item === "shipmentInfo") return renderShipmentInfo();
        if (item === "colors") return renderColors();
        if (item === "addons") return renderAddonsTitle();
        if (item === "trackOffers") return renderTrackOffers();
        if (item === "shareDetails") return <ShareDetails id={data.id} shareData={{
            model: data.model, name: data.name, priceAfterOffer: data.priceAfterOffer,
            hasOffer: data.hasOffer, priceExchange: data.priceExchange, image: data.image
        }} views={data.numberOfViews} isFav={data.favorite} />;
        if (item === "detailsListHeader") return renderDetailsListHeader();
        if (item === "specs") return <ProductSpecs data={data} />;
        if (item === "specsTwo") return <ProductSpecsTwo data={data} />;
        if (item === "warranty") return <ProductWarranty data={data} />;
        if (item === "video") return <ProductVideo videoUrl={data.video} isConnected={isConnected} />;
        if (item === "similar") return <SimilarProducts data={similarData} />;
    }

    if (error) {
        return (
            <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
                <Header title={t('carDetails')} />
                <View style={{ flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20, alignSelf: "stretch", alignItems: "center", justifyContent: "center" }}>
                    <Text size={7} bold style={{ lineHeight: lineScale(9) }}>{t('ui-error-happened')}</Text>
                    <Button title={t('ui-retry')} size={7} color="white" backgroundColor={colors.buttonPrimary} radius={20} style={{
                        paddingHorizontal: scale(20), paddingVertical: 0, paddingTop: scale(6), paddingBottom: scale(6)
                    }} onPress={() => getProductDetails()} />
                </View>
            </View>
        );
    }

    if (loading) {
        return (
            <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
                <Header title={t('carDetails')} />
                <View style={{ flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20, alignSelf: "stretch", alignItems: "center", justifyContent: "center" }}>
                    <LottieLoading style={{ flex: 1 }} loading={true} />
                </View>
            </View>
        );
    }

    if (data) {
        return (
            <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
                <Header title={t('carDetails')} />
                {renderStickyHeader()}
                <FlatList style={{ flex: 1, backgroundColor: "white" }} contentContainerStyle={{ paddingBottom: scale(10) }}
                    showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" scrollEnabled={true}
                    data={["slider", "borderedView", "info", "installment", "shipmentInfo", "colors", "addons", "trackOffers", "shareDetails", "detailsListHeader", "specs", "specsTwo", "warranty", "video", "similar"]}
                    stickyHeaderIndices={[STICKY_HEADER_INDEX]} initialNumToRender={20}
                    ref={listRef} bounces={false} nestedScrollEnabled={true} overScrollMode={"never"} renderItem={({ item, index }) => renderView(item)}
                    viewabilityConfig={viewabilityConfig}
                    onViewableItemsChanged={({ viewableItems, changed }) => {
                        listenerIsViewStuck(viewableItems, changed);
                        handleitemSnap(viewableItems, changed);
                    }}
                />

                <View style={{
                    alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(), paddingVertical: scale(10),
                    shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                    shadowColor: '#000000',
                    shadowRadius: 10,
                    shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                    flexDirection: 'row', alignItems: "center", paddingHorizontal: scale(20)
                }}>
                    {renderAction()}
                </View>
            </View>
        );
    }
}

export default ProductDetails;