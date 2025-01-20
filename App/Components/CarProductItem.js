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
import { addFavoriteApi, addSubscriptionApi, deleteSubscriptionApi, removeFavoriteApi } from '../Utils/api';

const CarProductItem = props => {
    const {
        data,
        expand,
        shipment,
        homeItem,
        subPage,
        showColors,
        padding,
        fromFavPage,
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

    const [fav, setFav] = useState(fromFavPage ? true : data.favorite);
    const [loadingFav, setLoadingFav] = useState(false);
    const [modalLoginVisible, setModalLoginVisible] = useState(false);
    const [loadingShare, setLoadingShare] = useState(false);
    const [shareOptions, setShareOptions] = useState({});
    const [inCart, setInCart] = useState(false);
    const [modalRemoveFromCart, setModalRemoveFromCart] = useState(false);
    const [modalWarningVisible, setModalWarningVisible] = useState(false);
    const [modalExistCartVisible, setModalExistCartVisible] = useState(false);
    const [loadingSub, setLoadingSub] = useState(false);
    const [isSubbed, setIsSubbed] = useState(data.followOffers)
    const [totalPrice, setTotalPrice] = useState(0);
    const [priceAfterOffer, setPriceAfterOffer] = useState(0);

    useEffect(() => {
        setIsSubbed(data.followOffers);
    }, [data.followOffers]);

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
        // let prices = calculatePrice(data, props.company);
        // if (prices[0] === 0 && prices[1] === 0) {
        //     prices[0] = data.price; prices[1] = data.priceAfterOffer;
        // }
        // setTotalPrice(prices[0]);
        // setPriceAfterOffer(prices[1]);
        setFav(props.fav ? props.fav : data.favorite);
        // shareSetup(prices[1]);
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

    const addToCart = async () => {
        if (!user.id) {
            navigation.navigate('LoginModal');
            return;
        }
        if (cartProducts.length > 0 && cartProducts[0].id === data.id) {
            ShowMessage(t('productExists'), 'info');
            return;
        }
        if (cartProducts.length > 0 && cartProducts[0].id !== data.id) {
            navigation.navigate('AddToCartSuccessModal', {
                replace: true, addOnConfirm: async () => {
                    let response = await modifyCart([data], data.priceAfterOffer);
                    if (response) {
                        navigation.navigate('AddToCartSuccessModal');
                    }
                }
            });
            return;
        }
        let response = await modifyCart([data], data.priceAfterOffer);
        if (response) {
            navigation.navigate('AddToCartSuccessModal');
        }
    }

    let addRemoveFav = (isFav = false) => {
        setLoadingFav(true);
        if (fav) {
            removeFavoriteApi(data.id).then(res => {
                setLoadingFav(false);
                setFav(false);
                dispatch(refresh(['favList', 'homeList', 'searchList', 'subList']));
                ShowMessage(t('Done remove to favorite successfully'), 'success');
            }).catch(error => {
                ShowMessage(error, 'fail');
                setLoadingFav(false);
            });
        } else {
            addFavoriteApi(data.id).then(res => {
                setLoadingFav(false);
                setFav(true);
                dispatch(refresh(['favList', 'homeList', 'searchList', 'subList']));
                ShowMessage(t('Done add to favorite successfully'), 'success');
            }).catch(error => {
                ShowMessage(error, 'fail');
                setLoadingFav(false);
            })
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
                dispatch(refresh(['subList', 'homeList', 'searchList']));
                ShowMessage(t('followOfferCanceled'), 'success');
            }).catch(error => {
                setLoadingSub(false);
                ShowMessage(error, 'fail')
            });
        }
        else {
            addSubscriptionApi(data.id).then(res => {
                setLoadingSub(false);
                setIsSubbed(true);
                dispatch(refresh(['subList', 'homeList', 'searchList']));
                ShowMessage(t('followSuccess'), 'success');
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
            <TouchableOpacity disabled={loadingFav} activeOpacity={0.8} style={{
                alignItems: 'center', justifyContent: 'center', backgroundColor: "#F3F3F3", borderWidth: 1,
                borderColor: "#E4E4E4", ...defaultStyles.circle(7),
            }} onPress={() => {
                if (!token) {
                    navigation.navigate('LoginModal');
                    return;
                }
                addRemoveFav(fav);
            }}>
                {loadingFav ? <ActivityIndicator color={"black"} /> : fav ? <Icon name="heart" type="AntDesign" color={colors.highlight} size={6.5} /> : <Icon name="hearto" type="AntDesign" color={"#1A1A1A"} size={6.5} />}
            </TouchableOpacity>
        );
    }

    const renderVehicleState = () => {
        if (data.status && data.status.id !== 'AVAILABLE') {
            return (
                <View style={{
                    position: 'absolute', top: scale(10), right: scale(10), alignItems: 'center', justifyContent: 'center',
                    backgroundColor: "white", borderRadius: 20, paddingHorizontal: scale(10)
                }}>
                    <Text color={colors.highlight} size={6} style={{ lineHeight: lineScale(8) }}>{typeof data.status.name === 'object' ? rtl ? data.status.name.ar : data.status.name.en : data.status.name}</Text>
                </View>
            );
        }
    }

    const renderIncExMessage = () => {
        if (data.include) {
            return (
                <Text color={colors.textTriary} numberOfLines={1} size={5.5} style={{ lineHeight: lineScale(!rtl ? 5.5 : 6.5) }}>
                    {typeof data.include.name === 'object' ? rtl ? data.include.name.ar : data.include.name.en : data.include.name}
                </Text>
            );
        }
    };

    const renderColors = () => {
        if (data.interiorColor && (data.interiorColor.code || data.interiorColor.code2) && (showColors || !homeItem)) {
            return (
                <View style={{ marginHorizontal: scale(4), width: scaledWidth(9), borderRadius: 20, overflow: "hidden", flexDirection: 'row', height: scaledHeight(1.5) }}>
                    {data.interiorColor.code ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${data.interiorColor.code.includes('#') ? '' : '#'}${data.interiorColor.code}` }} /> : null}
                    <View style={{ borderRightWidth: 1, borderRightColor: "white", backgroundColor: "white" }} />
                    {data.interiorColor.code2 ? <View style={{ flex: 1, overflow: "hidden", backgroundColor: `${data.interiorColor.code2.includes('#') ? '' : '#'}${data.interiorColor.code2}` }} /> : null}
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

                    <View style={{ flexDirection: 'row', paddingTop: scale(!rtl ? 0 : 2) }}>
                        <Icon name="eye" type="SimpleLineIcons" color="#1A1A1A" size={6} />
                        <Text color={colors.textTriary} size={5.5} style={{ paddingHorizontal: scale(4), lineHeight: lineScale(Platform.OS === 'ios' ? 5.5 : !rtl ? 5.5 : 6.5) }}>{`${data.numberOfViews} ${t('person')}`}</Text>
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
                addToCart();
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
        if (data.status.id !== 'AVAILABLE') {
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
        }, expand ? { width: scaledWidth(68) } : {}, padding ? { marginHorizontal: scale(20) } : {}]}>

            <Image source={{ uri: `${data.image}` }} style={{ flex: 1, height: scaledHeight(24), borderRadius: 10, overflow: 'hidden' }} resizeMode={"cover"} />
            {renderVehicleState()}
            {renderInfo()}
            <View style={{ alignSelf: 'stretch', borderTopColor: "#E3E3E3", borderTopWidth: 1, marginTop: scale(8), marginBottom: scale(4), marginHorizontal: scale(5) }} />
            <View style={{ alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: scale(2), marginHorizontal: scale(5) }}>
                <View style={{}}>
                    <Text color={colors.textSecondary} size={7.5} bold style={{ lineHeight: lineScale(10) }}>{`${parseInt(data.hasOffer ? data.priceAfterOffer : data.priceExchange)} ${t('EG')}`}</Text>
                    {data.hasOffer ? <Text color={colors.textTriary} size={6.5} style={{ lineHeight: lineScale(8.5), textDecorationLine: 'line-through' }}>{`${parseInt(data.priceExchange)} ${t('EG')}`}</Text> : null}
                </View>
                {renderAction()}
            </View>
        </TouchableOpacity>
    );
};

export default CarProductItem;
