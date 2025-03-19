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


const Swiper = (props) => {

    const { data, overrideWidth, hidePagination, overrideResizeMode, deepPath } = props;
    const [currentIndex, setCurrentIndex] = useState(0);

    const renderItem = (item, index) => {
        return (
            <TouchableOpacity activeOpacity={0.8} style={{ width: scaledWidth(100), alignSelf: 'center' }} key={index} disabled={deepPath ? !item.referenceType || item?.referenceType.id === "NONE" : false}
                onPress={() => props.onItemPressed ? props.onItemPressed(item) : null}>
                <FastImage
                    source={{
                        uri: typeof item === 'object' ? item.image.includes('http') ? `${item.image}` : `${API_ENDPOINT1_ASSET}${item.image}`
                            : item.includes('http') ? `${item}` : `${API_ENDPOINT1_ASSET}${item}`
                    }} style={[props.itemStyle, { flex: 1, height: scaledHeight(props.height) }]} resizeMode={overrideResizeMode ? overrideResizeMode : "cover"} defaultSource={Images.logoDefaultSmall} />
            </TouchableOpacity>
        );
    }

    if (data && data.length > 0) {
        return (
            <>
                <Carousel sliderWidth={scaledWidth(overrideWidth ? overrideWidth : 100)} sliderHeight={scaledHeight(props.height)}
                    itemWidth={scaledWidth(overrideWidth ? overrideWidth : 100)} itemHeight={scaledHeight(props.height)}
                    data={data} renderItem={({ item }, index) => renderItem(item, index)}
                    layout={'default'}
                    autoplayDelay={1000} autoplayInterval={3000} loop={true} autoplay={true}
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
                        marginHorizontal: scale(2.8), backgroundColor: "rgba(46, 124, 190, 0.2)"
                    }} />} />}
            </>
        );
    }
}

export default Swiper;