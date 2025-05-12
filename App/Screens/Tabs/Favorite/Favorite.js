import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, View } from 'react-native';
import { useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Empty, Header, LottieLoading } from '../../../Components';
import CarProductItem from '../../../Components/CarProductItem';
import { getFavoriteApi } from '../../../Utils/api';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { scale } from '../../../Utils/responsiveUtils';
import ShowMessage from '../../../Utils/ShowMessage';

const Favorite = (props) => {
    const { t, i18n } = useTranslation();
    const { token, rtl, favList } = useSelector((state) => ({
        token: state.auth.token,
        rtl: state.lang.rtl,
        favList: state.list.favList,
    }));
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    const getFavList = () => {
        if (!token) {
            setData([]);
            return;
        }
        setLoading(true);
        getFavoriteApi({ limit: 50 }).then(res => {
            setData(res.data);
            setLoading(false);
            setError(false);
        }).catch(error => {
            ShowMessage(error, 'fail');
            setLoading(false);
            setError(true);
        })
    }

    useEffect(() => {
        getFavList();
    }, [token, favList]);

    if (error) {
        return (
            <View style={{
                flex: 1, backgroundColor: colors.statusBarPrimary
            }}>
                <Header titleBig={t('favLong')} noBack notif />
                <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20 }}>
                    <Empty retry={() => getFavList()} />
                </View>
            </View>
        );
    }

    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header titleBig={t('favLong')} noBack notif />
            <FlatList data={data} style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20 }} showsVerticalScrollIndicator={false}
                contentContainerStyle={{ flexGrow: 1, marginTop: scale(10), paddingBottom: scale(20), ...defaultStyles.iosBottomMargin() }} keyExtractor={(item) => item.id}
                ItemSeparatorComponent={<View style={{ marginVertical: scale(5) }} />} removeClippedSubviews={false}
                renderItem={({ item }) => <CarProductItem data={item} padding fromFavPage />}
                ListEmptyComponent={loading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noCarsFound')} subText={t('browseAndChooseCar')} image={Images.emptyFav} />} />
        </View>
    );
}

export default Favorite;