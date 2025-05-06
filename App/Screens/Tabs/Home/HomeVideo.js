import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, Linking, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../../Components';
import defaultStyles from '../../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
// import Video from 'react-native-video';
import WebView from 'react-native-webview';

const HomeVideo = (props) => {
    const { videoUrl } = props;
    const [videoId, setVideoId] = useState('');

    useEffect(() => {
        // getVideoId();
    }, []);

    const getVideoId = () => {
        if (!videoUrl) {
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

    // if (!videoUrl) {
    //     return;
    // }

    return (
        <View style={{ alignSelf: 'stretch', marginTop: scale(10), marginHorizontal: scale(20), borderTopWidth: 1, borderTopColor: "#E9E9E9", paddingTop: scale(12) }}>
            <View style={{ height: scaledHeight(25), borderRadius: 20, alignSelf: 'stretch', overflow: "hidden" }}>
                {/* <WebView overScrollMode='never' style={{ opacity: 0.99 }} source={{ uri: !videoId ? `${videoUrl}` : `https://www.youtube.com/embed/${videoId}` }} allowsFullscreenVideo={true} javaScriptEnabled={true}
                    startInLoadingState={true} renderLoading={() => <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, flex: 1, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={"black"} /></View>} /> */}
                <Image source={Images.homeBanner} style={{ flex: 1, height: scaledHeight(25) }} resizeMode="stretch" />
            </View>
        </View>
    );
}

export default HomeVideo;