import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, View, TouchableOpacity, Animated, Dimensions, I18nManager } from 'react-native';
import { API_ENDPOINT, API_ENDPOINT1, API_ENDPOINT1_ASSET } from "../configs";
import { scale, scaledHeight, scaledWidth } from "../Utils/responsiveUtils";
import { Image } from "../Components";
import colors from "../Utils/colors";
import defaultStyles from "../Utils/defaultStyles";
import FastImage from "react-native-fast-image";
import Images from "../Assets/Images";
import { cdnImage } from "../Utils/HelperFunctions";
import { useSelector } from "react-redux";

const Swiper = (props) => {
    const { width } = Dimensions.get('window');
    const AUTO_SCROLL_INTERVAL = 3000;
    const { data, overrideWidth, hidePagination, overrideResizeMode, deepPath, autoPlay, alignment, useScrollView, loop, useNativeImage } = props;
    const { rtl } = useSelector((state) => ({
        rtl: state.lang.rtl,
    }));
    const scrollX = useRef(new Animated.Value(0)).current;
    const flatListRef = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(rtl ? data.length - 1 : 0);
    const isAutoScroll = useRef(false);

    useEffect(() => {
        if (autoPlay || typeof autoPlay !== 'boolean') {
            const interval = setInterval(() => {
                const nextIndex = rtl ? currentIndex === 0 ? data.length - 1 : currentIndex - 1 : (currentIndex + 1) % data.length;
                scrollToIndex(nextIndex);
            }, AUTO_SCROLL_INTERVAL);
            return () => clearInterval(interval);
        }
    }, [currentIndex]);

    const scrollToIndex = (index) => {
        isAutoScroll.current = true;
        flatListRef.current?.scrollToIndex({ index: rtl ? data.length - 1 - index : index, animated: true });
        setCurrentIndex(index);
        props.setIndex ? props.setIndex(index) : null;
    };

    const onMomentumScrollEnd = (e) => {
        if (isAutoScroll.current) {
            isAutoScroll.current = false;
            return;
        }
        const offsetX = e.nativeEvent.contentOffset.x;
        const rawIndex = Math.round(offsetX / scaledWidth(overrideWidth ? overrideWidth : 100));
        setCurrentIndex(rawIndex);
        props.setIndex ? props.setIndex(rawIndex) : null;
    };

    const renderItem = (item, index) => {
        return (
            <View style={{ alignSelf: 'stretch', alignItems: 'center', width: scaledWidth(overrideWidth ? overrideWidth : 100) }}>
                <TouchableOpacity activeOpacity={0.8} style={{ width: scaledWidth(overrideWidth ? overrideWidth : 100), height: scaledHeight(props.height) }} key={deepPath ? item.id : index} disabled={deepPath ? !item.referenceType || item?.referenceType.id === "NONE" : false}
                    onPress={() => props.onItemPressed ? props.onItemPressed(item) : null}>
                    {useNativeImage ? <Image source={{
                        uri: typeof item === 'object' ? item.image.includes('http') ? cdnImage(`${item.image}`, 90, scaledWidth(100)) : cdnImage(`${API_ENDPOINT1_ASSET}${item.image}`, 90, scaledWidth(100))
                            : item.includes('http') ? cdnImage(`${item}`, 90, scaledWidth(100)) : cdnImage(`${API_ENDPOINT1_ASSET}${item}`, 90, scaledWidth(100))
                    }} style={[props.itemStyle, { flex: 1, height: scaledHeight(props.height) }]} resizeMode={overrideResizeMode ? overrideResizeMode : "cover"} /> :
                        <FastImage
                            source={{
                                uri: typeof item === 'object' ? item.image.includes('http') ? cdnImage(`${item.image}`, 90, scaledWidth(100)) : cdnImage(`${API_ENDPOINT1_ASSET}${item.image}`, 90, scaledWidth(100))
                                    : item.includes('http') ? cdnImage(`${item}`, 90, scaledWidth(100)) : cdnImage(`${API_ENDPOINT1_ASSET}${item}`, 90, scaledWidth(100))
                            }} style={[props.itemStyle, { flex: 1, height: scaledHeight(props.height) }]} resizeMode={overrideResizeMode ? overrideResizeMode : "cover"} defaultSource={Images.logoDefaultSmall} />}
                </TouchableOpacity>
            </View>
        );
    }

    if (data && data.length > 0) {
        return (
            <>
                <Animated.FlatList horizontal={true} pagingEnabled={true} showsHorizontalScrollIndicator={false}
                    ref={(r) => {
                        flatListRef.current = r;
                        if (props.reference) {
                            props.reference(r);
                        }
                    }} data={data} renderItem={({ item, index }) => renderItem(item, index)} keyExtractor={(_, index) => index.toString()}
                    onScroll={Animated.event(
                        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                        { useNativeDriver: false }
                    )}
                    snapToInterval={scaledWidth(overrideWidth ? overrideWidth : 100)}
                    decelerationRate="fast"
                    onMomentumScrollEnd={onMomentumScrollEnd}
                    scrollEventThrottle={16} />
                {hidePagination ? null : <View style={{ marginTop: scale(8), marginBottom: scale(5), alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', flexDirection: rtl ? "row-reverse" : 'row' }}>
                    {data.map((_, i) => {
                        return (
                            <View style={{ ...defaultStyles.circle(1.8), marginHorizontal: scale(2.8), backgroundColor: i === currentIndex ? colors.textSecondary : "rgba(46, 124, 190, 0.4)" }} />
                        )
                    })}
                </View>}
            </>
        );
    }
}

export default Swiper;