import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { getAddressesListApi } from '../../Utils/api';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import ShowMessage from '../../Utils/ShowMessage';
import Row from './Row';

const AddressesList = (props) => {
    const { t, i18n } = useTranslation();
    const { rtl, user, addressList } = useSelector((state) => ({
        rtl: state.lang.rtl,
        user: state.auth.user,
        addressList: state.list.addressList,
    }));
    const [data, setData] = useState([{ id: 1 }, { id: 2 }, { id: 3 }]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // loadData();
    }, [addressList]);

    const loadData = () => {
        setLoading(true);
        getAddressesListApi({ user: user.id }).then(res => {
            setData(res.data);
            // console.log("RESULT ADDRESSES:::: ", res.data);
            setLoading(false);
        }).catch(error => {
            setLoading(false);
            ShowMessage(t('error'), 'fail');
        })
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={t('addresses')} />
            <View style={{ flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20 }}>
                <FlatList showsVerticalScrollIndicator={false} style={{ flex: 1 }}
                    contentContainerStyle={{ flexGrow: 1, paddingTop: scale(14) }}
                    data={data} keyExtractor={(item) => item.id}
                    ListEmptyComponent={loading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noAddressesFound')} subText={t('addAddressesToView')} image={Images.emptyAddresses} />}
                    renderItem={({ item }) => <Row item={item} />}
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
                            props.navigation.navigate('AddAddress');
                        }}>
                        <Icon name="plus" type="Entypo" color="white" size={11} style={{ marginTop: scale(4) }} />
                        <Text size={8} color="white" style={{ marginHorizontal: scale(2) }}>{t('Add a new address')}</Text>
                    </Button>
                </View>
            </View>
        </View>
    );
}

export default AddressesList;