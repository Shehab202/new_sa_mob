import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { API_ENDPOINT } from '../../configs';
import FastImage from 'react-native-fast-image';
import { useNavigation } from '@react-navigation/native';
import ImageViewer from 'react-native-image-zoom-viewer';

const ImageZoom = (props) => {
    const { image } = props.route.params ?? {};
    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.9)" }}>
            <View style={{ flexDirection: 'row', height: scaledHeight(8), alignItems: 'center', marginHorizontal: scale(20), ...defaultStyles.iosMargin() }}>
                <TouchableOpacity activeOpacity={0.8} style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: "white", ...defaultStyles.circle(10) }} onPress={() => {
                    navigation.pop();
                }}>
                    <Icon name="close" type="AntDesign" color={colors.textPrimary} size={9} />
                </TouchableOpacity>
            </View>

            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', marginBottom: scale(20), borderRadius: 15, overflow: "hidden" }}>
                <ImageViewer imageUrls={[{ url: image }]} backgroundColor={"transparent"}
                    renderImage={(props) => <FastImage {...props} style={{ width: scaledWidth(90), flex: 1, borderRadius: 15 }} resizeMode="cover" defaultSource={Images.logoDefaultSmall} />}
                    style={{ width: scaledWidth(90) }} menus={({ cancel, saveToLocal }) => <></>} saveToLocalByLongPress={false} renderIndicator={(currentIndex, allSize) => null}
                    loadingRender={() => <FastImage style={{ width: scaledWidth(80), flex: 1, borderRadius: 20 }} resizeMode="contain" defaultSource={Images.logoDefaultSmall} />} />
            </View>
        </View>
    );
}

export default ImageZoom;