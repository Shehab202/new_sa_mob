import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, RefreshControl } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { getNotifApi, markAsReadApi } from '../../Utils/api';
import NotifRow from './NotifRow';

const Notifications = (props) => {
    const { t, i18n } = useTranslation();
    const { rtl, notifList } = useSelector((state) => ({
        rtl: state.lang.rtl,
        notifList: state.list.notifList,
    }));

    const [notifications, setnotifications] = useState([]);
    const [page, setPage] = useState(1);
    const [pageCount, setPageCount] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        getNotifs(page);
    }, [page]);

    useEffect(() => {
        setPage(1);
        getNotifs(1);
    }, [notifList]);

    const getNotifs = (page) => {
        if (page > pageCount && pageCount !== 0) {
            return;
        }
        setLoading(true);
        getNotifApi(page).then(res => {
            console.log("NOTIFSS::::: ", res.data.data);
            setPageCount(res.data.pageCount)
            setnotifications(page === 1 ? res.data.data : [...notifications, ...res.data.data]);
            setLoading(false);
            setError(false);
            markAsRead();
        }).catch(error => {
            console.log("ERROR::::: ", error);
            setError(true);
            setLoading(false);
        })
    }

    const markAsRead = () => {
        markAsReadApi();
    }

    if (error) {
        return (
            <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
                <Header title={t('Notifications')} />
                <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20 }}>
                    <Empty retry={() => {
                        setPage(1);
                        getNotifs(1);
                    }} />
                </View>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={t('Notifications')} />
            <FlatList keyExtractor={(item) => item.id} data={notifications} style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20 }} showsVerticalScrollIndicator={false}
                contentContainerStyle={{ flexGrow: 1, marginTop: scale(14), ...defaultStyles.iosBottomMargin() }}
                renderItem={({ item }) => <NotifRow item={item} />} removeClippedSubviews={false}
                ListEmptyComponent={loading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noNotifsFound')} subText={t('pleaseTryAgain')} image={Images.emptyNotif} />}
                onEndReachedThreshold={0.2}
                onEndReached={(d) => {
                    if (notifications.length > 0) {
                        setPage(prev => {
                            if (prev > pageCount && pageCount !== 0) {
                                return prev;
                            }
                            return prev + 1;
                        });
                    }
                }}
                refreshControl={<RefreshControl refreshing={loading && notifications.length > 0} onRefresh={() => {
                    setPage(1);
                    getNotifs(1);
                }} />}
                ItemSeparatorComponent={<View style={{ marginVertical: scale(4) }} />} />
        </View>
    );
}

export default Notifications;