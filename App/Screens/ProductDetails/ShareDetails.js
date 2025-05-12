import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, ActivityIndicator, Linking, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { API_ENDPOINT, APPLINK } from '../../configs';
import Clipboard from '@react-native-clipboard/clipboard';
import ShowMessage from '../../Utils/ShowMessage';
import { addFavoriteApi, removeFavoriteApi } from '../../Utils/api';
import { refresh } from '../../Redux/list';
import { useNavigation } from '@react-navigation/native';
import Share from 'react-native-share';
import ReactNativeBlobUtil from 'react-native-blob-util';

const ShareDetails = (props) => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const { user, token, rtl, company } = useSelector(state => ({
        user: state.auth.user,
        token: state.auth.token,
        rtl: state.lang.rtl,
        company: state.auth.company,
    }));
    const dispatch = useDispatch();
    const { id, views, isFav, shareData } = props;
    const [link, setLink] = useState('');
    const [fav, setFav] = useState(isFav);
    const [loadingFav, setLoadingFav] = useState(false);
    const [loadingShare, setLoadingShare] = useState(false);

    const generateLink = () => {
        let url = `${id}`;
        url = encodeURIComponent(url);
        let _link = `${APPLINK}car/${url}`;
        // console.log("LINKKK:::: ", _link);
        setLink(_link);
    }

    useEffect(() => {
        generateLink();
    }, []);

    const lang = () => {
        return rtl ? "ar" : "en";
    }

    const share = async (whatsApp = false) => {
        setLoadingShare(true);
        let filePath = null;
        const configOptions = { fileCache: true };
        ReactNativeBlobUtil.config(configOptions)
            .fetch('GET', `${shareData.image}`)
            .then(resp => {
                filePath = resp.path();
                ReactNativeBlobUtil.fs
                    .readFile(filePath, 'base64')
                    .then(async newData => {
                        let base64Data = `data:image/png;base64,` + newData;
                        setLoadingShare(false);
                        if (whatsApp) {
                            await Share.shareSingle({
                                title: '',
                                message:
                                    t('orderYourCar') +
                                    ' - ' +
                                    `${typeof shareData.name === 'object' ? shareData.name[lang] : shareData.name}` +
                                    ' - ' +
                                    t('model') +
                                    ` "${shareData.model}"` +
                                    '\n' +
                                    t('thePrice') +
                                    ` ${parseInt(shareData.priceAfterOffer)} ${t('EG')} ` +
                                    t('through1') +
                                    '\n' + `${APPLINK}car/${id}`,
                                subject: 'Share Link',
                                url: base64Data,
                                social: Share.Social.WHATSAPP,
                                whatsAppNumber: "201118912155"
                            }).catch(error => {
                                // user didn't share
                                console.log("SHARE ERROR::: ", error);
                                setLoadingShare(false);
                            });
                        }
                        else {
                            await Share.open({
                                title: '',
                                message:
                                    t('orderYourCar') +
                                    ' - ' +
                                    `${typeof shareData.name === 'object' ? shareData.name[lang] : shareData.name}` +
                                    ' - ' +
                                    t('model') +
                                    ` "${shareData.model}"` +
                                    '\n' +
                                    t('thePrice') +
                                    ` ${parseInt(shareData.priceAfterOffer)} ${t('EG')} ` +
                                    t('through1') +
                                    '\n' + `${APPLINK}car/${id}`,
                                subject: 'Share Link',
                                url: base64Data,
                            }).catch(error => {
                                // user didn't share
                                console.log("SHARE ERROR::: ", error);
                                setLoadingShare(false);
                            });
                        }
                    })
                    .catch(error => {
                        console.log("SHARE ERROR::: ", error);
                        setLoadingShare(false);
                    });
            })
            .catch(error => {
                console.log("SHARE ERROR::: ", error);
                setLoadingShare(false);
            });
    }

    let addRemoveFav = (isFav = false) => {
        setLoadingFav(true);
        if (fav) {
            removeFavoriteApi(id).then(res => {
                setLoadingFav(false);
                setFav(false);
                dispatch(refresh(['favList', 'homeList', 'searchList', 'subList']));
                ShowMessage(t('Done remove to favorite successfully'), 'success');
            }).catch(error => {
                ShowMessage(error, 'fail');
                setLoadingFav(false);
            });
        } else {
            addFavoriteApi(id).then(res => {
                setLoadingFav(false);
                setFav(true);
                dispatch(refresh(['favList', 'homeList', 'searchList', 'subList']));
                ShowMessage(t('Done add to favorite successfully'), 'success');
            }).catch(error => {
                ShowMessage(error, 'fail');
                setLoadingFav(false);
            });
        }
    };

    return (
        <View style={{ alignSelf: 'stretch', paddingHorizontal: scale(20), paddingTop: scale(12), paddingBottom: scale(8) }}>
            <View style={{ flexDirection: 'row', alignSelf: 'stretch', alignItems: 'center' }}>
                <View style={{ flex: 1, flexDirection: 'row', alignItems: "center", justifyContent: "space-between" }}>
                    <Text bold size={7.5} style={{ lineHeight: lineScale(9.5) }}>{t('shareAd')}</Text>
                    <Text color={colors.textTriary} size={5.5} style={{ lineHeight: lineScale(6.5), paddingHorizontal: scale(6) }}>{`${views} ${t('person')}`}</Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center", }}>
                    <View style={{ backgroundColor: "#EFEFEF", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(10) }}>
                        <Icon name="eye" type="SimpleLineIcons" color="#808080" size={9} />
                    </View>
                    <View style={{ marginHorizontal: scale(3) }} />
                    <TouchableOpacity disabled={loadingFav} activeOpacity={0.8} onPress={() => {
                        if (!token) {
                            navigation.navigate('LoginModal');
                            return;
                        }
                        addRemoveFav(fav);
                    }} style={{ backgroundColor: "#EFEFEF", alignItems: "center", justifyContent: "center", ...defaultStyles.circle(10) }}>
                        {loadingFav ? <ActivityIndicator color={"black"} /> : fav ? <Icon name="heart" type="AntDesign" color={colors.highlight} size={9} /> : <Icon name="hearto" type="AntDesign" color={"#1A1A1A"} size={9} />}
                    </TouchableOpacity>
                </View>
            </View>

            <View style={{ flexDirection: 'row', alignSelf: 'stretch', alignItems: 'center', marginTop: scale(4) }}>
                <View style={{ flex: 1, backgroundColor: "#ECECEC", borderRadius: 20 + scale(4), paddingHorizontal: scale(4), paddingVertical: scale(3), flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ alignItems: 'center', justifyContent: "center", backgroundColor: "white", ...defaultStyles.circle(10) }}>
                        <Icon name="link" type="AntDesign" color={colors.textSecondary} size={9} />
                    </View>
                    <View style={{ flex: 1, paddingHorizontal: scale(6) }}>
                        <Text size={6.5} color="#636270" style={{ lineHeight: lineScale(9) }} numberOfLines={1}>{link}</Text>
                    </View>
                    <TouchableOpacity style={{ paddingHorizontal: scale(6) }} activeOpacity={0.8} onPress={() => {
                        Clipboard.setString(link);
                        ShowMessage(t('doneCopy'), 'info');
                    }}>
                        <Icon name="copy-outline" type="Ionicons" color="#808080" size={9} />
                    </TouchableOpacity>
                </View>
                <View style={{ marginHorizontal: scale(6) }} />
                <View style={{ flexDirection: "row", alignItems: "center", }}>
                    {/* <TouchableOpacity disabled={loadingShare} activeOpacity={0.8} style={{ borderColor: "#CECECE", borderWidth: 1, alignItems: "center", justifyContent: "center", ...defaultStyles.circle(10) }}
                        onPress={() => {
                            share(true);
                        }}>
                        {loadingShare ? <ActivityIndicator color={"black"} /> : <Image source={Images.whatsGreen} equalSize={7} resizeMode="contain" />}
                    </TouchableOpacity> */}
                    {/* <View style={{ marginHorizontal: scale(3) }} /> */}
                    <TouchableOpacity disabled={loadingShare} activeOpacity={0.8} onPress={() => {
                        share();
                    }} style={{ borderColor: "#CECECE", borderWidth: 1, alignItems: "center", justifyContent: "center", ...defaultStyles.circle(10) }}>
                        {loadingShare ? <ActivityIndicator color={"black"} /> : <Icon name="share-outline" type="Ionicons" color={"black"} size={10} style={Platform.OS === 'ios' && !rtl ? { marginStart: scale(2) } : {}} />}
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

export default ShareDetails;