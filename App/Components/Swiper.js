import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, View, TouchableOpacity } from 'react-native';
import { API_ENDPOINT, API_ENDPOINT1, API_ENDPOINT1_ASSET } from "../configs";
import { scale, scaledHeight, scaledWidth } from "../Utils/responsiveUtils";
import { Image } from "../Components";
import Carousel, { Pagination } from 'react-native-snap-carousel';
import colors from "../Utils/colors";
import defaultStyles from "../Utils/defaultStyles";
import FastImage from "react-native-fast-image";
import Images from "../Assets/Images";
import { cdnImage } from "../Utils/HelperFunctions";


const Swiper = (props) => {

    const { data, overrideWidth, hidePagination, overrideResizeMode, deepPath, autoPlay, alignment, useScrollView, loop, useNativeImage } = props;
    const [currentIndex, setCurrentIndex] = useState(0);

    const renderItem = (item, index) => {
        return (
            <TouchableOpacity activeOpacity={0.8} style={{ width: scaledWidth(100), alignSelf: 'center' }} key={deepPath ? item.id : index} disabled={deepPath ? !item.referenceType || item?.referenceType.id === "NONE" : false}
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
        );
    }

    if (data && data.length > 0) {
        return (
            <>
                <Carousel sliderWidth={Math.round(scaledWidth(overrideWidth ? overrideWidth : 100))} sliderHeight={scaledHeight(props.height)}
                    itemWidth={Math.round(scaledWidth(overrideWidth ? overrideWidth : 100))} itemHeight={scaledHeight(props.height)}
                    data={data} renderItem={({ item }, index) => renderItem(item, index)}
                    // layout={'default'}
                    ref={(r) => {
                        if (props.reference) {
                            props.reference(r);
                        }
                    }}
                    firstItem={alignment ? alignment : 0}
                    useScrollView={useScrollView}
                    activeSlideAlignment={"start"}
                    autoplayDelay={3000} autoplayInterval={3000} loop={typeof loop === 'boolean' ? loop : true} autoplay={typeof autoPlay === 'boolean' ? autoPlay : true}
                    onSnapToItem={(index) => {
                        setCurrentIndex(index);
                        props.setIndex ? props.setIndex(index) : null;
                    }} />
                {hidePagination ? null : <Pagination activeDotIndex={currentIndex} dotsLength={data.length}
                    containerStyle={props.product ? {
                        position: 'absolute', bottom: 5,
                        paddingTop: 0, paddingBottom: 0, alignSelf: 'center'
                    } :
                        {
                            marginTop: scale(8), marginBottom: scale(8),
                            paddingTop: 0, paddingBottom: 0,
                        }}
                    dotElement={<View style={{
                        ...defaultStyles.circle(1.8),
                        marginHorizontal: scale(2.8), backgroundColor: colors.textSecondary
                    }} />}
                    inactiveDotElement={<View style={{
                        ...defaultStyles.circle(1.8),
                        marginHorizontal: scale(2.8), backgroundColor: "rgba(46, 124, 190, 0.4)"
                    }} />} />}
            </>
        );
    }
}

export default Swiper;