import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, Linking, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { deleteAddressStorage } from '../../Redux/address';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import { deleteAddressApi } from '../../Utils/api';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import ShowMessage from '../../Utils/ShowMessage';

const Row = (props) => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const { item, fromModal, chosenAddress } = props;
    const { rtl } = useSelector(state => ({
        rtl: state.lang.rtl,
    }));
    const [loading, setLoading] = useState(false);

    // useEffect(() => {
    //     console.log("ITEM::: ", item);
    // }, []);

    const requestDelete = () => {
        setLoading(true);
        deleteAddressApi(item.id).then(res => {
            ShowMessage(t('Done delete address successfully'), 'success');
            deleteAddressStorage(item.id);
            setLoading(false);
        }).catch(error => {
            ShowMessage(error, 'fail');
            setLoading(false);
        });
    }

    return (
        <TouchableOpacity activeOpacity={0.8} disabled={!fromModal} style={{
            marginHorizontal: scale(20), borderWidth: 1, borderColor: "#ECECEC", flexDirection: 'row',
            paddingHorizontal: scale(10), paddingTop: scale(8), paddingBottom: scale(10), borderRadius: 10
        }} onPress={() => {
            if (fromModal) {
                chosenAddress(item);
            }
        }}>
            <Image source={Images.location} equalSize={6} resizeMode="contain" />
            <View style={{ flex: 1, paddingHorizontal: scale(10) }}>
                <Text bold size={7} style={{ lineHeight: lineScale(9) }}>{item.name}</Text>
                <Text size={6.5} color={colors.textFourth} style={{ lineHeight: lineScale(8.5) }}>{item.street}</Text>
                <Text size={6.5} color={colors.textFourth} style={{ lineHeight: lineScale(8.5) }}>{`${typeof item.region.name === 'object' ? rtl ? item.region.name.ar : item.region.name.en : item.region.name}${t('comma')} ${typeof item.city.name === 'object' ? rtl ? item.city.name.ar : item.city.name.en : item.city.name}${t('comma')} ${typeof item.country.name === 'object' ? rtl ? item.country.name.ar : item.country.name.en : item.country.name}`}</Text>
            </View>
            {fromModal ? null : <View style={{ position: 'absolute', bottom: scale(4), right: scale(8), flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity disabled={loading} style={{
                    backgroundColor: "#F3F3F3", borderWidth: 1, borderColor: "#DBDBDB", alignItems: 'center',
                    justifyContent: "center", ...defaultStyles.circle(7)
                }} activeOpacity={0.8} onPress={() => {
                    navigation.navigate('DeleteAddressModal', {
                        confirm: () => {
                            requestDelete();
                        }
                    });
                }}>
                    {loading ? <ActivityIndicator color={"#141513"} /> : <Icon name="delete" type="AntDesign" color="#141513" size={7} />}
                </TouchableOpacity>
                <View style={{ marginHorizontal: scale(4) }} />
                <TouchableOpacity disabled={loading} style={{
                    backgroundColor: "#F3F3F3", borderWidth: 1, borderColor: "#DBDBDB", alignItems: 'center',
                    justifyContent: "center", ...defaultStyles.circle(7)
                }} activeOpacity={0.8} onPress={() => {
                    navigation.navigate('AddAddress', {
                        edit: true, data: item,
                    })
                }}>
                    <Icon name="edit-3" type="Feather" color="#141513" size={7} />
                </TouchableOpacity>
            </View>}
        </TouchableOpacity>
    );
}

export default Row;