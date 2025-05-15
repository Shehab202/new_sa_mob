import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, ImageBackground, Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import { Header, Icon, Image, Text } from '../../../Components';
import { TabButton } from '../../../Navigation/TabButton';
import colors from '../../../Utils/colors';
import { useSelector } from 'react-redux';
import { API_ENDPOINT } from '../../../configs';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import defaultStyles from '../../../Utils/defaultStyles';
import Images from '../../../Assets/Images';
import { useNavigation } from '@react-navigation/native';
import { cdnImage } from '../../../Utils/HelperFunctions';
import { RectButton } from 'react-native-gesture-handler';

const CategoryList = (props) => {
    const navigation = useNavigation();
    const { t, i18n } = useTranslation();
    const { rtl } = useSelector(state => ({
        rtl: state.lang.rtl,
    }))
    const { data } = props;

    const renderRow = (item) => {
        return (
            <View style={{ alignSelf: 'stretch', borderRadius: 20, height: scaledHeight(15), overflow: "hidden" }}>
                <ImageBackground source={{ uri: cdnImage(`${item.image}`, 80, scaledWidth(60)) }} style={{ backgroundColor: colors.textFourth, width: scaledWidth(45), flex: 1, overflow: "hidden" }} resizeMode="stretch">
                    <RectButton underlayColor={"rgba(0,0,0,0.9)"} onPress={() => {
                        navigation.navigate('Search', { category: item.id, type: item.type.id, name: typeof item.name === 'object' ? rtl ? item.name.ar : item.name.en : item.name, filterByFlag: item.filterByFlag })
                    }} style={{ flex: 1, justifyContent: "flex-end", paddingHorizontal: scale(25), paddingBottom: scale(6) }}>
                        <Text color="white" size={7} style={{ lineHeight: lineScale(8), textAlign: 'center' }}>{typeof item.name === 'object' ? rtl ? item.name.ar : item.name.en : item.name}</Text>
                    </RectButton>
                </ImageBackground>
            </View>
        );
    }

    if (!data || data.length === 0) {
        return;
    }

    return (
        <View style={{ alignSelf: 'stretch' }}>
            <View style={[{ alignSelf: 'stretch', marginTop: scale(8), height: scaledHeight(16) }, Platform.OS === 'ios' ? {} : { alignItems: "center" }]}>
                <FlatList data={data} showsHorizontalScrollIndicator={false} horizontal={true} keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingEnd: scale(20), paddingStart: scale(20) }} renderItem={({ item }) => renderRow(item)}
                    ItemSeparatorComponent={<View style={{ marginHorizontal: scale(4) }} />} />
            </View>
        </View>
    );
}

export default CategoryList;