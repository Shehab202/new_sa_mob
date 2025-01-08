import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ImageBackground, Linking, Platform, View } from 'react-native';
import { useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Image, Text } from '../../Components';
import { ANDROID_STORE_LINK, IOS_STORE_LINK } from '../../configs';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';

const UpdateNeeded = (props) => {
    const { t } = useTranslation();
    return (
        <View style={{
            flex: 1, backgroundColor: "black"
        }}>
            <ImageBackground style={{ width: scaledWidth(100), flex: 1, alignItems: 'center', justifyContent: 'center' }} source={Images.splash} resizeMode="cover">
                <Image source={Images.logoBorder} equalSize={36} resizeMode="contain" />
                <View style={{ alignSelf: 'stretch', position: 'absolute', bottom: 0, right: 0, left: 0, zIndex: 501 }}>
                    <View style={{
                        backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20,
                        paddingTop: scale(16), alignItems: "center"
                    }}>
                        <Text bold size={8} style={{ lineHeight: lineScale(10) }}>{t('updateNeeded')}</Text>
                        <View style={{
                            alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                            marginTop: scale(12),
                            shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                            shadowColor: '#000000',
                            shadowRadius: 10,
                            shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                        }}>
                            <Button title={t('update')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                                style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }} onPress={() => {
                                    if (Platform.OS === 'ios') {
                                        Linking.openURL(IOS_STORE_LINK);
                                    }
                                    else {
                                        Linking.openURL(ANDROID_STORE_LINK);
                                    }
                    
                                }} />
                        </View>
                    </View>
                </View>
            </ImageBackground>
        </View>
    );
}

export default UpdateNeeded;