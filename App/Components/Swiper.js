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
import { RectButton } from 'react-native-gesture-handler';

const Swiper = (props) => {
    const { width } = Dimensions.get('window');
    const AUTO_SCROLL_INTERVAL = 3000;
    const { data, overrideWidth, hidePagination, overrideResizeMode, deepPath, autoPlay, pressable, useNativeImage, stopListeningToChanges } = props;
    const { rtl } = useSelector((state) => ({
        rtl: state.lang.rtl,
    }));
    const scrollX = useRef(new Animated.Value(0)).current;
    const flatListRef = useRef(null);
    // const [currentIndex, setCurrentIndex] = useState(rtl ? data.length - 1 : 0);
    const [currentIndex, setCurrentIndex] = useState(0);
    const isAutoScroll = useRef(false);

    useEffect(() => {
        if (autoPlay || typeof autoPlay !== 'boolean') {
            const interval = setInterval(() => {
                // const nextIndex = rtl ? currentIndex === 0 ? data.length - 1 : currentIndex - 1 : (currentIndex + 1) % data.length;
                const nextIndex = (currentIndex + 1) % data.length;
                scrollToIndex(nextIndex);
            }, AUTO_SCROLL_INTERVAL);
            return () => clearInterval(interval);
        }
    }, [currentIndex]);

    const scrollToIndex = (index) => {
        isAutoScroll.current = true;
        flatListRef.current?.scrollToIndex({ index: index, animated: true, viewPosition: 0.5 });
        setTimeout(() => {
            isAutoScroll.current = false;
        }, 600);
        setCurrentIndex(index);
        props.setIndex ? props.setIndex(index) : null;
    };

    const viewabilityConfig = useRef({
        viewAreaCoveragePercentThreshold: 50,
    }).current;

    const onViewableItemsChanged = useRef(({ viewableItems }) => {
        if (stopListeningToChanges?.current) return;
        if (isAutoScroll.current) return;
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index);
            props.setIndex ? props.setIndex(viewableItems[0].index, data.length) : null;
        }
    }).current;

    const isActiveDot = (index) => {
        return rtl ? index === data.length - 1 - currentIndex : index === currentIndex;
    }

    const renderItem = (item, index) => {
        return (
            <View style={{ alignSelf: 'stretch', alignItems: 'center', width: scaledWidth(overrideWidth ? overrideWidth : 100) }}>
                <RectButton underlayColor={"rgba(0,0,0,0.9)"} style={{ width: scaledWidth(overrideWidth ? overrideWidth : 100), height: scaledHeight(props.height) }} key={deepPath ? item.id : index} enabled={pressable ? true : deepPath ? (!item.referenceType || item?.referenceType.id === "NONE") ? false : true : false}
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
                </RectButton>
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
                    getItemLayout={(data, index) => (
                        { length: Math.round(scaledWidth(overrideWidth ? overrideWidth : 100)), offset: Math.round(scaledWidth(overrideWidth ? overrideWidth : 100)) * index, index }
                    )}
                    snapToInterval={scaledWidth(overrideWidth ? overrideWidth : 100)}
                    decelerationRate="fast"
                    onViewableItemsChanged={onViewableItemsChanged}
                    viewabilityConfig={viewabilityConfig}
                    scrollEventThrottle={16} />
                {hidePagination ? null : <View style={{ marginTop: scale(8), marginBottom: scale(5), alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', flexDirection: rtl ? "row-reverse" : 'row' }}>
                    {data.map((_, i) => {
                        return (
                            <View style={{ ...defaultStyles.circle(1.8), marginHorizontal: scale(2.8), backgroundColor: isActiveDot(i) ? colors.textSecondary : "rgba(46, 124, 190, 0.4)" }} />
                        )
                    })}
                </View>}
            </>
        );
    }
}

export default Swiper;