import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { addSubscriptionApi, deleteSubscriptionApi, getProductDetailsApi, getProductsApi } from '../../Utils/api';
import { API_ENDPOINT } from '../../configs';
import ProductSlider from './ProductSlider';
import ShareDetails from './ShareDetails';
import ProductSpecs from './ProductSpecs';
import SimilarProducts from './SimilarProducts';
import CarProductItem from '../../Components/CarProductItem';
import { refresh } from '../../Redux/list';
import ShowMessage from '../../Utils/ShowMessage';
import { modifyCart } from '../../Redux/cart';

const ProductDetails = (props) => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const { id, subPage } = props.route.params || {};
    const { user, token, rtl } = useSelector((state) => ({
        user: state.auth.user,
        token: state.auth.token,
        rtl: state.lang.rtl,
    }));
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState();
    const [data, setData] = useState();
    const [similarData, setSimilarData] = useState();
    const [loadingSub, setLoadingSub] = useState(false);
    const [isSubbed, setIsSubbed] = useState(false);

    useEffect(() => {
        getProductDetails();
    }, []);

    const getProductDetails = () => {
        setLoading(true);
        getProductDetailsApi(id, user ? { userId: user.id } : {}).then(res => {
            setData(res);
            getSimilarProducts(res.brand);
            setIsSubbed(res.subscription);
            setLoading(false);
            console.log("RES:::: ", res);
        }).catch(error => {
            console.log("ERROR::: ", error);
            setError("error");
            setLoading(false);
        });
    }

    const getSimilarProducts = (brand) => {
        getProductsApi({ brand: brand.id, limit: 10 }).then(res => {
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
            deleteSubscriptionApi(subPage ? subPage : data.id).then(res => {
                setLoadingSub(false);
                setIsSubbed(false);
                dispatch(refresh(['subList']));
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
            addSubscriptionApi({ product: data.id, user: user.id }).then(res => {
                setLoadingSub(false);
                setIsSubbed(true);
                dispatch(refresh(['subList']));
                ShowMessage(t('doneSuccess'), 'success');
            }).catch(error => {
                setLoadingSub(false);
                ShowMessage(error, 'fail')
            });
        }
    }

    const addToCart = async () => {
        if (!user.id) {
            props.navigation.navigate('LoginModal');
            return;
        }
        let response = await modifyCart([data], data.priceAfterOffer);
        if (response) {
            props.navigation.navigate('AddToCartSuccessModal');
        }
    }

    const lang = () => {
        return rtl ? "ar" : "en";
    }

    const renderIncExMessage = () => {
        if (data.includingTaxesAndPlatesExceptInsurance) {
            return (
                <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(8) }}>
                    {t('incTaxAndPlateExInsurance')}
                </Text>
            );
        }
        if (data.includingTransferAndOwnershipExceptInsurance) {
            return (
                <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(8) }}>
                    {t('incTransferAndOwnerExInsurance')}
                </Text>
            );
        }
        if (data.includingAndExceptCustomsAndTaxes) {
            return (
                <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(8) }}>
                    {t('incAndExCustomsAndTaxes')}
                </Text>
            );
        }
    };

    const renderInfo = () => {
        return (
            <View style={{ alignSelf: 'stretch', paddingHorizontal: scale(20) }}>
                <View style={{ flex: 1, }}>
                    <Text bold size={8} style={{ lineHeight: lineScale(10) }}>{typeof data.name === 'object' ? data.name[lang()] : data.name}</Text>
                    <Text size={6} color={colors.textTriary} style={{ lineHeight: lineScale(8), paddingTop: scale(2) }}>{`${t('adNo')}: ${data.advNumber}`}</Text>
                    <Text color={colors.textSecondary} size={8} bold style={{ lineHeight: lineScale(11) }}>{`${parseFloat(data.priceAfterOffer).toFixed(2)} ${t('EG')}`}</Text>
                    {renderIncExMessage()}
                </View>
            </View>
        );
    }

    const renderShipmentInfo = () => {
        return (
            <View style={{ paddingHorizontal: scale(20), backgroundColor: "rgba(46, 124, 190, 0.15)", flexDirection: 'row', paddingVertical: scale(10) }}>
                <Image source={Images.airShipment} equalSize={5.5} resizeMode="contain" />
                <Text size={6.5} style={{ lineHeight: lineScale(8.5), paddingHorizontal: scale(4) }}>{t('inAirShipment')}</Text>
                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    props.navigation.navigate('ShipmentModal');
                }}>
                    <Image source={Images.info2} equalSize={5.5} resizeMode="contain" />
                </TouchableOpacity>
            </View>
        );
    }

    const renderColors = () => {
        return (
            <View style={{
                borderTopWidth: 1, borderBottomWidth: 1, borderColor: "#E9E9E9", paddingTop: scale(8), paddingBottom: scale(10),
                flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20)
            }}>
                <View style={{ alignSelf: 'stretch' }}>
                    <Text bold size={7.5} style={{ lineHeight: lineScale(9.5) }}>{t('extColor')}</Text>
                    {/* <View style={{ marginTop: scale(4), width: scaledWidth(14), borderRadius: 10, overflow: "hidden", height: scaledHeight(3.5), backgroundColor: `${data.exteriorColor.code.includes('#') ? '' : '#'}${data.exteriorColor.code}` }} /> */}
                    <View style={{ marginTop: scale(4), width: scaledWidth(14), borderRadius: 10, overflow: "hidden", height: scaledHeight(3.5), backgroundColor: `black` }} />
                </View>

                {data.variousInteriorColor && (data.variousInteriorColor.code || data.variousInteriorColor.code2) ? <View style={{ alignSelf: "stretch", borderRightWidth: 1, borderColor: "#E9E9E9", marginHorizontal: scale(16), marginVertical: scale(2) }} /> : null}

                {data.variousInteriorColor && (data.variousInteriorColor.code || data.variousInteriorColor.code2) ? <View style={{ alignSelf: 'stretch' }}>
                    <Text bold size={7.5} style={{ lineHeight: lineScale(9.5) }}>{t('inColor')}</Text>
                    <View style={{ marginTop: scale(4), width: scaledWidth(14), borderRadius: 10, overflow: "hidden", flexDirection: "row", height: scaledHeight(3.5) }}>
                        {data.variousInteriorColor.code ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${data.variousInteriorColor.code.includes('#') ? '' : '#'}${data.variousInteriorColor.code}` }} /> : null}
                        <View style={{ borderRightWidth: 1, borderRightColor: "white", backgroundColor: "white" }} />
                        {data.variousInteriorColor.code2 ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${data.variousInteriorColor.code2.includes('#') ? '' : '#'}${data.variousInteriorColor.code2}` }} /> : null}
                    </View>
                </View> : null}
            </View>
        );
    }

    const renderAction = () => {
        if (subPage) {
            return (
                <TouchableOpacity disabled={loadingSub} activeOpacity={0.8} style={{
                    borderRadius: 20, flex: 1, backgroundColor: "#EDEDED",
                    paddingTop: scale(4), paddingBottom: scale(6), alignItems: 'center', justifyContent: 'center'
                }} onPress={() => {
                    addRemoveSubscription(false);
                }}>
                    {loadingSub ? <ActivityIndicator color={colors.textSecondary}  size={responsiveFontSize(9)} /> : <Text color={colors.textSecondary} size={7.5}>{t('stopTrackingOffer')}</Text>}
                </TouchableOpacity>
            );
        }
        return (
            <>
                <Button title={t('orderNow')} size={7.5} color="white" elevation={2} backgroundColor={colors.buttonPrimary} radius={20}
                    style={{ flex: 1, paddingVertical: 0, borderWidth: 0, paddingTop: scale(4), paddingBottom: scale(6) }} onPress={() => {
                        addToCart();
                    }} />
                <View style={{ marginHorizontal: scale(4) }} />

                <View style={{ borderWidth: 1, borderColor: "#D8D8D8", borderRadius: 20, paddingHorizontal: scale(8), paddingVertical: scale(6), flexDirection: 'row', alignItems: 'center' }}>
                    <Switch disabled={loadingSub} reducedSize onPress={() => {
                        addRemoveSubscription(!isSubbed);
                    }} active={isSubbed} />
                    {loadingSub ? <ActivityIndicator color={colors.textSecondary} /> : <Text size={6.5} color={colors.textTriary} style={{ paddingHorizontal: scale(6), lineHeight: lineScale(8.5) }}>{t('sendOtherOffers')}</Text>}
                </View>
            </>
        );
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
                <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" bounces={false}>
                    <ProductSlider images={Array.isArray(data.slider) && data.slider.length > 0 ? data.slider : []} />
                    <View style={{
                        flex: 1, flexGrow: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20, marginTop: scale(18), alignSelf: "stretch",
                        paddingTop: scale(10), paddingBottom: scale(10)
                    }}>
                        {renderInfo()}

                        <View style={{ borderTopWidth: 1, borderColor: "#E9E9E9", marginTop: scale(6), paddingTop: scale(6), paddingBottom: scale(4), flexDirection: 'row', alignItems: "center", marginHorizontal: scale(20) }}>
                            <Image source={Images.calendar} equalSize={7} resizeMode="contain" />
                            <Text size={6.5} style={{ lineHeight: lineScale(8.5), paddingHorizontal: scale(4) }}>{t('installmentService')}</Text>
                            <TouchableOpacity activeOpacity={0.8} onPress={() => {

                            }}>
                                <Image source={Images.info2} equalSize={5.5} resizeMode="contain" />
                            </TouchableOpacity>
                        </View>

                        {renderShipmentInfo()}
                        {renderColors()}
                        <ShareDetails id={data.id} views={data.numberOfViews} />
                        <ProductSpecs data={data} />
                        <SimilarProducts data={similarData} />
                    </View>
                </ScrollView>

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