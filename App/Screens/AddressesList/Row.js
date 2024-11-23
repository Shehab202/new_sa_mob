import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, Linking } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';

const Row = (props) => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const { item, fromModal } = props;
    const { rtl } = useSelector(state => ({
        rtl: state.lang.rtl,
    }));

    return (
        <TouchableOpacity activeOpacity={0.8} disabled={!fromModal} style={{
            marginHorizontal: scale(20), borderWidth: 1, borderColor: "#ECECEC", flexDirection: 'row',
            paddingHorizontal: scale(10), paddingTop: scale(8), paddingBottom: scale(10), borderRadius: 10
        }} onPress={() => {
            
        }}>
            <Image source={Images.pin} equalSize={6} resizeMode="contain" />
            <View style={{ flex: 1, paddingHorizontal: scale(10) }}>
                <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{"المنزل"}</Text>
                <Text size={6.5} color={colors.textFourth} style={{ lineHeight: lineScale(8.5) }}>{"طريق الملك فهد، العليا، الرياض، السعودية"}</Text>
                <Text size={6.5} color={colors.textFourth} style={{ lineHeight: lineScale(8.5) }}>{`${t('building')}: ${9} - ${t('floor')}: 4`}</Text>
            </View>
            {fromModal ? null : <View style={{ position: 'absolute', bottom: scale(4), right: scale(8), flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity style={{
                    backgroundColor: "#F3F3F3", borderWidth: 1, borderColor: "#DBDBDB", alignItems: 'center',
                    justifyContent: "center", ...defaultStyles.circle(7)
                }} activeOpacity={0.8} onPress={() => {

                }}>
                    <Icon name="delete" type="AntDesign" color="#141513" size={7} />
                </TouchableOpacity>
                <View style={{ marginHorizontal: scale(4) }} />
                <TouchableOpacity style={{
                    backgroundColor: "#F3F3F3", borderWidth: 1, borderColor: "#DBDBDB", alignItems: 'center',
                    justifyContent: "center", ...defaultStyles.circle(7)
                }} activeOpacity={0.8} onPress={() => {
                    navigation.navigate('AddAddress', {
                        edit: true, data: {
                            address: "المنزل",
                            street: "طريق الملك فهد",
                            latitude: 24.7280,
                            longitude: 46.7230,
                            city: {
                                id: 1,
                                name: "الرياض"
                            },
                            district: {
                                id: 1,
                                name: "العليا"
                            },
                            country: {
                                id: 1,
                                name: "السعودية"
                            },
                        }
                    })
                }}>
                    <Icon name="edit-3" type="Feather" color="#141513" size={7} />
                </TouchableOpacity>
            </View>}
        </TouchableOpacity>
    );
}

export default Row;