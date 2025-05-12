import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, FlatList, I18nManager, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Header, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import SegmentCircle from './SegmentCircle';

const Stories = (props) => {
    const { adsCategory } = useSelector((state) => ({
        adsCategory: state.slider.adsCategory,
    }));

    if (adsCategory && adsCategory.length > 0) {
        return (
            <View style={{
                backgroundColor: "#EBEBEB", alignSelf: 'stretch', borderTopLeftRadius: 20, borderTopRightRadius: 20,
                paddingTop: scale(10), paddingBottom: scale(22), marginBottom: -scale(20)
            }}>
                <View style={[{ alignSelf: "stretch", height: scaledWidth(24) }, Platform.OS === 'ios' ? {} : { alignItems: "flex-start" }]}>
                    <FlatList data={adsCategory} showsHorizontalScrollIndicator={false} horizontal={true} keyExtractor={(item) => item.id}
                        contentContainerStyle={{ paddingEnd: scale(20), paddingStart: scale(20) }} style={{ flex: 1 }} renderItem={({ item }) => <SegmentCircle adCategory={item} />}
                        ItemSeparatorComponent={<View style={{ marginHorizontal: scale(4) }} />} removeClippedSubviews={false} />
                </View>
            </View>
        );
    }
}

export default Stories;
