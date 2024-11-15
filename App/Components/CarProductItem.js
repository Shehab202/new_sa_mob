/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-shadow */
/* eslint-disable radix */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import { Text, Image, Icon, Button } from '../Components';
import ShowMessage from '../Utils/ShowMessage';
import { API_ENDPOINT } from '../configs';
import { modifyCart } from "../Redux/cart";
import { refresh } from "../Redux/list";
import axios from 'axios';
import Share from 'react-native-share';
import RNFetchBlob from 'react-native-fetch-blob';
import dynamicLinks from '@react-native-firebase/dynamic-links';
import { ActivityIndicator, Platform, TouchableOpacity, View } from 'react-native';
import { calculatePrice } from "../Utils/HelperFunctions";
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { lineScale, scale, scaledHeight, scaledWidth } from '../Utils/responsiveUtils';
import colors from '../Utils/colors';
import Images from '../Assets/Images';
import defaultStyles from '../Utils/defaultStyles';
import Switch from './Switch';
import { deleteSubscriptionApi } from '../Utils/api';

const CarProductItem = props => {
    const {
        data,
        expand,
        shipment,
        homeItem,
        subPage,
        showColors,
        padding
    } = props;

    const navigation = useNavigation();
    const { t, i18n } = useTranslation();
    const dispatch = useDispatch();
    const { user, token, rtl, cartPrice, cartProducts, cartCount, company } = useSelector((state) => ({
        user: state.auth.user,
        token: state.auth.token,
        rtl: state.lang.rtl,
        cartPrice: state.cart.price,
        cartProducts: state.cart.products,
        cartCount: state.cart.productsCount,
        company: state.auth.company,
    }));

    const [fav, setFav] = useState(props.fav ? props.fav : data.favorite);
    const [loadingFav, setLoadingFav] = useState(false);
    const [modalLoginVisible, setModalLoginVisible] = useState(false);
    const [loadingShare, setLoadingShare] = useState(false);
    const [shareOptions, setShareOptions] = useState({});
    const [inCart, setInCart] = useState(false);
    const [modalRemoveFromCart, setModalRemoveFromCart] = useState(false);
    const [modalWarningVisible, setModalWarningVisible] = useState(false);
    const [modalExistCartVisible, setModalExistCartVisible] = useState(false);
    const [loadingSub, setLoadingSub] = useState(false);
    const [isSubbed, setIsSubbed] = useState(data.subscription)
    const [totalPrice, setTotalPrice] = useState(0);
    const [priceAfterOffer, setPriceAfterOffer] = useState(0);

    const lang = () => {
        return rtl ? "ar" : "en";
    }

    let shareSetup = async (price) => {
        let link1 = `https://syartak/share?id=${data.id ? data.id : data._id}`;
        const link = await dynamicLinks().buildShortLink(
            {
                link: link1,
                // domainUriPrefix is created in your Firebase console
                domainUriPrefix: 'https://syartak.page.link',
                android: {
                    packageName: 'com.syartak',
                },
                ios: {
                    bundleId: 'org.ots.syartak',
                    appStoreId: '1626728467',
                },
            },
            'SHORT',
        );
        setShareOptions({
            title: '',
            message:
                t('orderYourCar') +
                ' - ' +
                `${typeof data.name === 'object' ? data.name[lang] : data.name}` +
                ' - ' +
                t('model') +
                ` "${typeof data.model.name === 'object' ? data.model.name[lang] : data.model.name}"` +
                '\n' +
                t('thePrice') +
                ` ${price} ${t('EG')} ` +
                t('through1') +
                '\n' + link,
            url: '',
            subject: 'Share Link',
        });
    }

    useEffect(() => {
        // console.log("DATA::::: ", data.id);
        let prices = calculatePrice(data, props.company);
        if (prices[0] === 0 && prices[1] === 0) {
            prices[0] = data.price; prices[1] = data.priceAfterOffer;
        }
        setTotalPrice(prices[0]);
        setPriceAfterOffer(prices[1]);
        setFav(props.fav ? props.fav : data.favorite);
        shareSetup(prices[1]);
    }, [data]);

    useEffect(() => {
        if (cartProducts.findIndex(x => x.id === (data.id ? data.id : data._id)) !== -1) {
            setInCart(true);
        } else {
            setInCart(false);
        }
    }, [cartProducts]);

    let share = async () => {
        setLoadingShare(true);
        let filePath = null;
        const configOptions = { fileCache: true };
        RNFetchBlob.config(configOptions)
            .fetch('GET', `${API_ENDPOINT}${data.image}`)
            .then(resp => {
                setLoadingShare(false);
                filePath = resp.path();
                RNFetchBlob.fs
                    .readFile(filePath, 'base64')
                    .then(async newData => {
                        let base64Data = `data:image/png;base64,` + newData;
                        await Share.open({
                            ...shareOptions,
                            url: base64Data,
                        }).catch(error => {
                            // user didn't share
                        });
                    })
                    .catch(error => {
                        setLoadingShare(false);
                    });
            })
            .catch(error => {
                setLoadingShare(false);
            });
    };

    let addToCart = (add = false) => {
        if (!add) {
            let prods = cartProducts.slice();
            let index = prods.findIndex(x => x.id === (data.id ? data.id : data._id));
            if (index !== -1) {
                prods.splice(index, 1);
                modifyCart(prods, 0);
            }
        } else {
            if (cartProducts.length > 0) {
                setModalExistCartVisible(true);
                return;
            }
            let prods = cartProducts.slice();
            prods.push({
                id: data.id ? data.id : data._id,
                product: data,
                quantity: 1,
                price: priceAfterOffer * 1,
            });
            modifyCart(prods, 0);
            showSuccess(t('Added successfully'));
        }
    };

    let addRemoveFav = (isFav = false) => {
        setLoadingFav(true);
        if (fav) {
            axios
                .delete(`${API_ENDPOINT}/favorites`, { data: { product: data.id ? data.id : data._id } })
                .then(res => {
                    setLoadingFav(false);
                    setFav(false);
                    refresh([
                        'favList',
                        'second',
                        'first',
                        'serList',
                        'catList',
                    ]);
                    showSuccess(I18n.t('Done remove to favorite successfully'));
                })
                .catch(error => {
                    console.log('ERROR::: ', error);
                    setLoadingFav(false);
                    if (!error.response) {
                        showError(I18n.t('ui-networkConnectionError'));
                        return;
                    } else if (Array.isArray(error.response.data.errors)) {
                        showError(error.response.data.errors[0].msg);
                    } else {
                        showError(error.response.data.errors);
                    }
                });
        } else {
            axios
                .post(`${API_ENDPOINT}/favorites`, { product: data.id ? data.id : data._id })
                .then(res => {
                    setLoadingFav(false);
                    setFav(res.data.favorite);
                    refresh([
                        'favList',
                        'second',
                        'first',
                        'serList',
                        'catList',
                    ]);
                    showSuccess(I18n.t('Done add to favorite successfully'));
                })
                .catch(error => {
                    console.log('ERROR::: ', error);
                    setLoadingFav(false);
                    if (!error.response) {
                        showError(I18n.t('ui-networkConnectionError'));
                        return;
                    } else if (Array.isArray(error.response.data.errors)) {
                        showError(error.response.data.errors[0].msg);
                    } else {
                        showError(error.response.data.errors);
                    }
                });
        }
    };

    const addRemoveSubscription = (subbed) => {
        if (!user.id) {
            navigation.navigate('LoginModal');
            return;
        }
        setLoadingSub(true);
        if (!subbed) {
            deleteSubscriptionApi(data.id).then(res => {
                setLoadingSub(false);
                setIsSubbed(false);
                dispatch(refresh(['subList']));
                ShowMessage(t('followOfferCanceled'), 'success');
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

    const renderShare = () => {
        return (
            <TouchableOpacity activeOpacity={0.8} style={{
                alignItems: 'center', justifyContent: 'center', backgroundColor: "#F3F3F3", borderWidth: 1,
                borderColor: "#E4E4E4", ...defaultStyles.circle(7),
            }}
                onPress={() => {

                }}>
                <Icon name="share-outline" type="Ionicons" color="#1A1A1A" size={7} />
            </TouchableOpacity>
        );
    }

    const renderFav = () => {
        return (
            <TouchableOpacity activeOpacity={0.8} style={{
                alignItems: 'center', justifyContent: 'center', backgroundColor: "#F3F3F3", borderWidth: 1,
                borderColor: "#E4E4E4", ...defaultStyles.circle(7),
            }} onPress={() => {
                if (!token) {
                    navigation.navigate('LoginModal');
                }
            }}>
                {fav ? <Icon name="heart" type="AntDesign" color={colors.highlight} size={6.5} /> : <Icon name="hearto" type="AntDesign" color={"#1A1A1A"} size={6.5} />}
            </TouchableOpacity>
        );
    }

    const renderVehicleState = () => {
        if (data.status !== 'NEW') {
            return (
                <View style={{
                    position: 'absolute', top: scale(10), right: scale(10), alignItems: 'center', justifyContent: 'center',
                    backgroundColor: "white", borderRadius: 20, paddingHorizontal: scale(10)
                }}>
                    <Text color={colors.highlight} size={6} style={{ lineHeight: lineScale(8) }}>{data.status === 'SOLD' ? t('sold') : t('reserved')}</Text>
                </View>
            );
        }
    }

    const renderIncExMessage = () => {
        if (data.includingTaxesAndPlatesExceptInsurance) {
            return (
                <Text color={colors.textTriary} size={5.5} style={{ lineHeight: lineScale(7.5) }}>
                    {t('incTaxAndPlateExInsurance')}
                </Text>
            );
        }
        if (data.includingTransferAndOwnershipExceptInsurance) {
            return (
                <Text color={colors.textTriary} size={5.5} style={{ lineHeight: lineScale(7.5) }}>
                    {t('incTransferAndOwnerExInsurance')}
                </Text>
            );
        }
        if (data.includingAndExceptCustomsAndTaxes) {
            return (
                <Text color={colors.textTriary} size={5.5} style={{ lineHeight: lineScale(7.5) }}>
                    {t('incAndExCustomsAndTaxes')}
                </Text>
            );
        }
    };

    const renderColors = () => {
        if (data.variousInteriorColor && (data.variousInteriorColor.code || data.variousInteriorColor.code2) && (showColors || !homeItem)) {
            return (
                <View style={{ marginHorizontal: scale(4), width: scaledWidth(9), borderRadius: 20, overflow: "hidden", flexDirection: 'row', height: scaledHeight(1.5) }}>
                    {data.variousInteriorColor.code ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${data.variousInteriorColor.code.includes('#') ? '' : '#'}${data.variousInteriorColor.code}` }} /> : null}
                    <View style={{ borderRightWidth: 1, borderRightColor: "white", backgroundColor: "white" }} />
                    {data.variousInteriorColor.code2 ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${data.variousInteriorColor.code2.includes('#') ? '' : '#'}${data.variousInteriorColor.code2}` }} /> : null}
                </View>
            );
        }
    }

    const renderShipmentData = () => {
        if (shipment) {
            return (
                <View style={{
                    marginTop: scale(3), borderRadius: 20, borderWidth: 1, borderColor: colors.textSecondary, paddingVertical: scale(2),
                    paddingHorizontal: scale(8), flexDirection: 'row', alignItems: 'center', alignSelf: "flex-start"
                }}>
                    <Image source={Images.airShipment} equalSize={4} resizeMode="contain" />
                    <Text size={5.5} style={{ paddingHorizontal: scale(5), lineHeight: lineScale(8.5) }}>{t('inAirShipment')}</Text>
                    <Icon name="info" type="MaterialIcons" color={colors.textSecondary} size={8} />
                </View>
            );
        }
    }

    const renderInfo = () => {
        return (
            <View style={{ alignSelf: 'stretch', flexDirection: 'row', paddingTop: scale(6), paddingStart: scale(4) }}>
                <View style={{ flex: 1, }}>
                    <Text bold size={6.5} style={{ lineHeight: lineScale(7.5) }}>{typeof data.name === 'object' ? data.name[lang()] : data.name}</Text>
                    <Text size={5.5} color={colors.textTriary} style={{ lineHeight: lineScale(6.5), paddingTop: scale(2) }}>{`${t('adNo')}: ${data.advNumber}`}</Text>

                    {renderIncExMessage()}

                    <View style={{ flexDirection: 'row', paddingTop: scale(2) }}>
                        <Icon name="eye" type="SimpleLineIcons" color="#1A1A1A" size={6} />
                        <Text color={colors.textTriary} size={5.5} style={{ paddingHorizontal: scale(4), lineHeight: lineScale(Platform.OS === 'ios' ? 5.5 : 6.5) }}>{`${data.numberOfViews} ${t('person')}`}</Text>
                        {renderColors()}
                    </View>

                    {renderShipmentData()}
                </View>

                <View style={{ alignSelf: 'stretch', justifyContent: "space-between", paddingEnd: scale(2) }}>
                    {renderFav()}
                    {renderShare()}
                </View>
            </View>
        );
    }

    const renderTrackOffer = () => {
        return (
            <View style={{ borderWidth: 1, borderColor: "#D8D8D8", borderRadius: 20, paddingHorizontal: scale(6), paddingVertical: scale(2), flexDirection: 'row', alignItems: 'center' }}>
                <Switch disabled={loadingSub} reducedSize onPress={() => {
                    addRemoveSubscription(!isSubbed);
                }} active={isSubbed} />
                <Text size={6.5} color={colors.textTriary} style={{ paddingHorizontal: scale(6), lineHeight: lineScale(8.5) }}>{t('followedOffers')}</Text>
            </View>
        );
    }

    const renderReserveButton = () => {
        return (
            <Button style={{ flexDirection: 'row', alignItems: "center", paddingHorizontal: scale(20), paddingBottom: scale(1), paddingTop: scale(4) }} radius={20} backgroundColor={colors.buttonPrimary} onPress={() => {
                modifyCart([data], data.priceAfterOffer);
            }}>
                <Text color="white" size={6.5} style={{ lineHeight: lineScale(8.5) }}>{data.category.type === 'CARS_FOR_SALE' ? t('reserveNow') : t('orderNow')}</Text>
                <View style={{ marginHorizontal: scale(2) }} />
                <Icon name="arrowleft" type="AntDesign" size={7} reverse color="white" />
            </Button>
        );
    }

    const renderAction = () => {
        if (homeItem) {
            return;
        }
        if (data.status !== 'NEW') {
            return renderTrackOffer();
        }
        if (subPage) {
            return <TouchableOpacity activeOpacity={0.8} onPress={() => {
                addRemoveSubscription(false);
            }} disabled={loadingSub} style={{ borderRadius: 20, paddingHorizontal: scale(4), paddingVertical: scale(2), backgroundColor: "#EDEDED", alignItems: 'center' }}>
                {loadingSub ? <ActivityIndicator color={colors.textSecondary} /> : <Text size={6} color={colors.textSecondary} style={{ paddingHorizontal: scale(6), lineHeight: lineScale(8) }}>{t('stopTrackingOffer')}</Text>}
            </TouchableOpacity>
        }
        return renderReserveButton();
    }

    return (
        <TouchableOpacity activeOpacity={0.8} onPress={() => {
            navigation.push("ProductDetails", { id: data.id, subPage: subPage });
        }} style={[{
            alignSelf: 'stretch', borderWidth: 1, borderColor: "#DFDFDF", borderRadius: 15,
            paddingHorizontal: scale(5), paddingVertical: scale(4)
        }, expand ? { width: scaledWidth(65) } : {}, padding ? { marginHorizontal: scale(20) } : {}]}>

            <Image source={{ uri: `${API_ENDPOINT}${data.image}` }} style={{ flex: 1, height: scaledHeight(18), borderRadius: 10, overflow: 'hidden' }} resizeMode="cover" />
            {renderVehicleState()}
            {renderInfo()}
            <View style={{ alignSelf: 'stretch', borderTopColor: "#E3E3E3", borderTopWidth: 1, marginTop: scale(8), marginBottom: scale(4), marginHorizontal: scale(5) }} />
            <View style={{ alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: scale(2), marginHorizontal: scale(5) }}>
                <Text color={colors.textSecondary} size={7.5} bold style={{ lineHeight: lineScale(10) }}>{`${parseFloat(data.priceAfterOffer).toFixed(2)} ${t('EG')}`}</Text>
                {renderAction()}
            </View>
        </TouchableOpacity>
    );
};

export default CarProductItem;
