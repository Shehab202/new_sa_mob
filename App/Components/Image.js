import React, { useEffect, useState } from "react";
import { Image as NImage, StyleSheet, View, ActivityIndicator, Platform } from 'react-native';
import Images from "../Assets/Images";
import colors from "../Utils/colors";
import defaultStyles from "../Utils/defaultStyles";
import { scaledHeight, scaledWidth } from "../Utils/responsiveUtils";
import FastImage from 'react-native-fast-image'


const Image = (props) => {
    const [loading, setLoading] = useState(false);
    const [loadError, setLoadError] = useState(false);

    let {
        source,
        resizeMode,
        equalSize,
        style,
        width,
        height,
    } = props;

    const isSourceStatic = () => {
        if (typeof source === 'object') {
            return false;
        }
        return true;
    }

    const [noLoad, setNoLoad] = useState(props.noLoad ? props.noLoad : isSourceStatic());
    const RImage = isSourceStatic() ? NImage : FastImage;

    const renderLoading = () => {
        return (
            <View style={{ ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' }}>
                {/* <ActivityIndicator size={12} color={colors.textPrimary} /> */}
            </View>
        );
    }

    const renderDefault = () => {
        return (
            <View style={{ ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' }}>
                <NImage source={Images.logoDefaultSmall} resizeMode="contain" style={{ flex: Platform.OS === 'ios' ? 0.7 : 0.8, opacity: Platform.OS === 'ios' ? 0.8 : 0.8 }} />
            </View>
        );
    }

    return (
        <View style={[width && { width: scaledWidth(width) }, height && { height: scaledHeight(height) },
        equalSize && { width: scaledWidth(equalSize), height: scaledWidth(equalSize) }, { overflow: 'hidden' }, style]}>
            <RImage style={{ width: '100%', height: '100%' }} resizeMode={resizeMode ? FastImage.resizeMode[resizeMode] : FastImage.resizeMode.contain}
                source={source} fallback={true}
                onLoadStart={() => {
                    setLoading(true);
                    setLoadError(false);
                }} onLoadEnd={() => {
                    setLoading(false);
                    setLoadError(false);
                }} onError={() => {
                    setLoadError(true);
                }} />
            {loading && !noLoad && renderLoading()}
            {(loading || loadError) && !noLoad && renderDefault()}
        </View>
    );
}

export default Image;