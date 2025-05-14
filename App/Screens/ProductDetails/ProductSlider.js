import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Swiper, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { API_ENDPOINT } from '../../configs';
import FastImage from 'react-native-fast-image';
import { useNavigation } from '@react-navigation/native';
import { cdnImage } from '../../Utils/HelperFunctions';

const ProductSlider = (props) => {
    const { status } = props;
    const [current, setCurrent] = useState(props.images[0] ? props.images[0] : "");
    const [currentIndex, setCurrentIndex] = useState(0);
    const carouselRef = useRef();
    const swiperRef = useRef();
    const thumbnailActivatedRef = useRef(false);
    const { rtl } = useSelector(state => ({
        rtl: state.lang.rtl,
    }));
    const navigation = useNavigation();

    const directionForDummies = (inverse = false) => {
        // if (Platform.OS === 'ios') {
        //     if (!rtl) return rtl;
        //     return inverse;
        // }
        return rtl;
    }

    const renderImage = (item, index) => {
        return (
            <TouchableOpacity activeOpacity={0.8} onPress={() => {
                thumbnailActivatedRef.current = true;
                setCurrent(item);
                setCurrentIndex(index);
                swiperRef.current.scrollToIndex({
                    index: index,
                    animated: true,
                    viewOffset: 0,
                    viewPosition: 0.5
                });
                setTimeout(() => {
                    thumbnailActivatedRef.current = false;
                }, 600);
            }}>
                {/* <Image source={{ uri: `${item}` }} height={8} width={25} style={{ borderRadius: 10, overflow: "hidden", borderWidth: 1, borderColor: currentIndex === index ? colors.textSecondary : "white" }} resizeMode="cover" /> */}
                <FastImage source={{ uri: cdnImage(`${item}`, 75, scaledWidth(30)), priority: FastImage.priority.high }} style={{ height: scaledHeight(8), width: scaledWidth(25), borderRadius: 10, overflow: "hidden", borderWidth: 1, borderColor: currentIndex === index ? colors.textSecondary : "white" }}
                    resizeMode="cover" defaultSource={Images.logoDefaultSmall} />
            </TouchableOpacity>
        );
    }

    const renderVehicleState = () => {
        if (status && status.id !== 'AVAILABLE') {
            return (
                <View style={{
                    position: 'absolute', top: scale(10), right: scale(30), alignItems: 'center', justifyContent: 'center',
                    backgroundColor: colors.highlight, borderRadius: 20, paddingHorizontal: scale(10), zIndex: 501
                }}>
                    <Text color={"white"} size={6} style={{ lineHeight: lineScale(8) }}>{typeof status.name === 'object' ? rtl ? status.name.ar : status.name.en : status.name}</Text>
                </View>
            );
        }
    }

    if (props.images.length === 0) {
        return;
    }

    return (
        <View style={{ alignSelf: "stretch", }}>
            <View style={{ alignSelf: "stretch", alignItems: 'center', marginBottom: scale(8) }}>
                {renderVehicleState()}
                {/* <TouchableOpacity activeOpacity={1} onPress={() => {
                    navigation.navigate('ImageZoom', { image: `${props.images[currentIndex]}` });
                }}> */}
                <Swiper data={props.images} reference={(r) => swiperRef.current = r} hidePagination loop={false} height={30} autoPlay={false} onItemPressed={(item) => {
                    navigation.navigate('ImageZoom', { images: props.images, initIndex: currentIndex });
                }} stopListeningToChanges={thumbnailActivatedRef}
                    setIndex={(index, length) => {
                        carouselRef.current.scrollToIndex({
                            // index: directionForDummies(true) ? props.images.length - 1 - index : index,
                            index: index,
                            animated: true,
                            viewOffset: 0,
                            viewPosition: 0.5
                        });
                        // setCurrentIndex(directionForDummies() ? props.images.length - 1 - index : index);
                        setCurrentIndex(index);
                    }}
                    itemStyle={{ borderRadius: 15, overflow: "hidden", borderWidth: 1, borderColor: "white", marginHorizontal: scale(20) }} />
                {/* <FastImage source={{ uri: cdnImage(`${props.images[currentIndex]}`, 90, scaledWidth(90)), priority: FastImage.priority.high }} style={{ borderRadius: 10, overflow: "hidden", borderWidth: 1, borderColor: "white", flex: 1, height: scaledHeight(30) }} defaultSource={Images.logoDefaultSmall} resizeMode="cover" /> */}
                {/* </TouchableOpacity> */}
                <View style={{ position: "absolute", bottom: scale(10), right: scale(28), backgroundColor: "rgba(0, 0, 0, 0.3)", borderRadius: 20, paddingHorizontal: scale(14) }}>
                    <Text color="white" size={6.5} style={{ lineHeight: lineScale(10) }}>{`${currentIndex + 1}/${props.images.length}`}</Text>
                </View>
            </View>

            <View style={[{ alignSelf: "stretch", paddingHorizontal: scale(20) }, props.images.length > 3 ? {} : { alignItems: "center" }]}>
                <FlatList data={props.images} style={{}} nestedScrollEnabled={true} showsHorizontalScrollIndicator={false} horizontal={true} ItemSeparatorComponent={<View style={{ marginHorizontal: scale(2.5) }} />}
                    renderItem={({ item, index }) => renderImage(item, index)} contentContainerStyle={[Platform.OS === 'ios' ? {} : { alignItems: "flex-start" }, { paddingHorizontal: scale(2), height: scaledHeight(8) }]} ref={carouselRef} />
                {currentIndex === props.images.length - 1 ? null : <TouchableOpacity style={{ position: "absolute", right: scale(6), top: scaledHeight(2), zIndex: 201, backgroundColor: colors.textSecondary, alignItems: 'center', justifyContent: "center", ...defaultStyles.circle(7) }}
                    activeOpacity={0.8} onPress={() => {
                        carouselRef.current.scrollToIndex({
                            index: currentIndex + 1,
                            animated: true,
                            viewOffset: 0,
                            viewPosition: 0.5
                        });
                        swiperRef.current.scrollToIndex({
                            index: currentIndex + 1,
                            animated: true,
                            viewOffset: 0,
                            viewPosition: 0.5
                        });
                        setCurrent(props.images[currentIndex + 1]);
                        setCurrentIndex(currentIndex + 1);
                    }}>
                    <Icon name="keyboard-arrow-left" type="MaterialIcons" color="white" size={11} reverse />
                </TouchableOpacity>}

                {currentIndex === 0 ? null : <TouchableOpacity style={{ position: "absolute", left: scale(6), top: scaledHeight(2), zIndex: 201, backgroundColor: colors.textSecondary, alignItems: 'center', justifyContent: "center", ...defaultStyles.circle(7) }}
                    activeOpacity={0.8} onPress={() => {
                        carouselRef.current.scrollToIndex({
                            index: currentIndex - 1,
                            animated: true,
                            viewOffset: 0,
                            viewPosition: 0.5
                        });
                        swiperRef.current.scrollToIndex({
                            index: currentIndex - 1,
                            animated: true,
                            viewOffset: 0,
                            viewPosition: 0.5
                        });
                        setCurrent(props.images[currentIndex - 1]);
                        setCurrentIndex(currentIndex - 1);
                    }}>
                    <Icon name="keyboard-arrow-right" type="MaterialIcons" color="white" size={11} reverse />
                </TouchableOpacity>}
            </View>
        </View>
    );
}

export default ProductSlider;