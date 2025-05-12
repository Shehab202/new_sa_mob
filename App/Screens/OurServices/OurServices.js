import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import { getAppServicesApi } from '../../Utils/api';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';

const OurServices = (props) => {
    const { t, i18n } = useTranslation();
    const { rtl, company } = useSelector((state) => ({
        rtl: state.lang.rtl,
        company: state.auth.company,
    }));
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);

    const loadData = () => {
        setLoading(true);
        getAppServicesApi().then(res => {
            setData(res.data);
            setLoading(false);
        }).catch(error => {
            setLoading(false);
        });
    }

    useEffect(() => {
        loadData();
    }, []);

    const renderRow = (item, index) => {
        return (
            <View key={item.id} style={{ alignSelf: 'stretch', paddingHorizontal: scale(20) }}>
                <View style={{ flexDirection: 'row', }}>
                    <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: colors.textSecondary, ...defaultStyles.circle(5) }}>
                        <Text color="white" size={6} bold style={{ lineHeight: lineScale(Platform.OS === 'ios' ? 7 : 8.5) }}>{index + 1}</Text>
                    </View>
                    <Text color={colors.textPrimary} size={7} style={{ lineHeight: lineScale(9), marginTop: scale(1), paddingHorizontal: scale(6) }}>{typeof item.title === 'object' ? rtl ? item.title.ar : item.title.en : item.title}</Text>
                </View>
                <View style={{ alignSelf: 'stretch', paddingTop: scale(4) }}>
                    <Text color={colors.textTriary} size={6} style={{ lineHeight: lineScale(8) }}>{typeof item.description === 'object' ? rtl ? item.description.ar : item.description.en : item.description}</Text>
                </View>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={t('ourService')} />
            <Image source={Images.logoBorder} equalSize={28} style={{ alignSelf: 'center' }} resizeMode="contain" />
            <FlatList showsVerticalScrollIndicator={false} style={{ flex: 1, backgroundColor: "white", marginTop: scale(14), borderTopRightRadius: 20, borderTopLeftRadius: 20 }}
                contentContainerStyle={{ flexGrow: 1, paddingTop: scale(14), paddingBottom: scale(10), ...defaultStyles.iosBottomMargin() }}
                data={data} keyExtractor={(item) => item.id} removeClippedSubviews={false}
                ListEmptyComponent={loading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noResultsFound')} />} renderItem={({ item, index }) => renderRow(item, index)}
                ItemSeparatorComponent={<View style={{ marginVertical: scale(12), marginHorizontal: scale(20), borderTopWidth: 1, borderTopColor: "#E9E9E9" }} />} />
        </View>
    );
}

export default OurServices;