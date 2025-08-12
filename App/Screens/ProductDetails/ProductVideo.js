import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, Linking, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { API_ENDPOINT } from '../../configs';
import WebView from 'react-native-webview';

const ProductVideo = (props) => {
    const { videoUrl, isConnected } = props;
    const [videoId, setVideoId] = useState('');

    useEffect(() => {
        getVideoId();
    }, []);

    const getVideoId = () => {
        if (!videoUrl || !isConnected) {
            return;
        }
        // console.log("VIDEO URL:::: ", videoUrl);
        if (videoUrl.includes('watch')) {
            let id = videoUrl.split(['='])[1];
            // console.log("ID:::: ", id);
            setVideoId(id);
        }
        else if (videoUrl.includes('tu.be') && videoUrl.includes("?si")) {
            let id = videoUrl.substring(videoUrl.indexOf(".be/") + 4, videoUrl.lastIndexOf("?si"));
            // console.log("ID:::: ", id);
            setVideoId(id);
        }
        else if (videoUrl.includes('tu.be')) {
            let id = videoUrl.substring(videoUrl.indexOf(".be/") + 4, videoUrl.length);
            // console.log("ID:::: ", id);
            setVideoId(id);
        }
    }

    if (!videoUrl || !isConnected) {
        return;
    }

    return (
        <View style={{ alignSelf: 'stretch', marginTop: scale(6), marginHorizontal: scale(20), borderTopWidth: 1, borderTopColor: "#E9E9E9", paddingTop: scale(12) }}>
            <View style={{ height: scaledHeight(25), borderRadius: 20, alignSelf: 'stretch', overflow: "hidden" }}>
                <WebView overScrollMode='never' style={{ opacity: 0.99 }} source={{ uri: !videoId ? `${videoUrl}` : `https://www.youtube.com/embed/${videoId}` }} allowsFullscreenVideo={true} javaScriptEnabled={true} />
            </View>
        </View>
    );
}

export default ProductVideo;