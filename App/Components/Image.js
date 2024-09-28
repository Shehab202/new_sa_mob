import React, { useEffect, useState } from "react";
import { Image as NImage, StyleSheet, View, ActivityIndicator, Platform } from 'react-native';
import Images from "../Assets/Images";
import colors from "../Utils/colors";
import defaultStyles from "../Utils/defaultStyles";
import { scaledHeight, scaledWidth } from "../Utils/responsiveUtils";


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

    const renderLoading = () => {
        return (
            <View style={{ ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size={12} color={colors.textPrimary} />
            </View>
        );
    }

    const renderDefault = () => {
        return (
            <View style={{ ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' }}>
                <NImage source={defaultStyles.imageDefaultIcon} resizeMode="contain" style={{ flex: Platform.OS === 'ios' ? 0.6 : 0.7, opacity: Platform.OS === 'ios' ? 0.5 : 0.6 }} />
            </View>
        );
    }

    return (
        <View style={[width && { width: scaledWidth(width) }, height && { height: scaledHeight(height) },
        equalSize && { width: scaledWidth(equalSize), height: scaledWidth(equalSize) }, { overflow: 'hidden' }, style]}>
            <NImage style={{ width: '100%', height: '100%' }} resizeMode={resizeMode ? resizeMode : 'contain'} source={source}
                onLoadStart={() => {
                    setLoading(true);
                    setLoadError(false);
                }} onLoadEnd={() => {
                    setLoading(false);
                    setLoadError(false);
                }} onError={() => {
                    setLoadError(true);
                }} />
            {loading && !props.noLoad && renderLoading()}
            {(loading || loadError) && !props.noLoad && renderDefault()}
        </View>
    );
}

export default Image;