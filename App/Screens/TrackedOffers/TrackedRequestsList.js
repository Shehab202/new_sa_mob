import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { getAddressesListApi, getCarOffersApi } from '../../Utils/api';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import ShowMessage from '../../Utils/ShowMessage';
import RequestRow from './RequestRow';

const TrackedRequestsList = (props) => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const { user, subList } = useSelector(state => ({
        user: state.auth.user,
        subList: state.list.subList
    }))
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);

    useEffect(() => {
        loadData();
    }, [subList]);

    const loadData = () => {
        setLoading(true);
        getCarOffersApi({ limit: 100, user: user.id }).then(res => {
            console.log("RES OFFERS::: ", res.data);
            setData(res.data);
            setLoading(false);
        }).catch(error => {
            setLoading(false);
            console.log("ERROR:::: ", error);
        })
    }

    return (
        <View style={{
            flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20,
            marginTop: scale(16),
        }}>
            <FlatList showsVerticalScrollIndicator={false} style={{ flex: 1 }}
                contentContainerStyle={{ flexGrow: 1, paddingTop: scale(14) }}
                data={data} keyExtractor={(item) => item.id} removeClippedSubviews={false}
                ListEmptyComponent={loading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noOffersFound')} subText={t('browseCarToAddOffers')} image={Images.emptyOffers} />}
                renderItem={({ item }) => <RequestRow item={item} />}
                ItemSeparatorComponent={<View style={{ marginVertical: scale(5) }} />} />
            <View style={{
                alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                shadowColor: '#000000',
                shadowRadius: 10,
                shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
            }}>
                <Button radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                    style={{
                        alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0,
                        marginHorizontal: scale(20), marginVertical: scale(12), flexDirection: 'row', alignItems: "center"
                    }} onPress={() => {
                        navigation.navigate('TrackOffersModal');
                    }}>
                    <Icon name="plus" type="Entypo" color="white" size={11} style={{ marginTop: scale(4) }} />
                    <Text size={8} color="white" style={{ marginHorizontal: scale(2) }}>{t('trackNewOffers')}</Text>
                </Button>
            </View>
        </View>
    );
}

export default TrackedRequestsList;