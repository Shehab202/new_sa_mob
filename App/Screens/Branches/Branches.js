import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, BackHandler } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import { getBranchesApi } from '../../Utils/api';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import ShowMessage from '../../Utils/ShowMessage';
import Row from './Row';

const Branches = (props) => {
    const { t, i18n } = useTranslation();
    const { rtl, company } = useSelector((state) => ({
        rtl: state.lang.rtl,
        company: state.auth.company,
    }));
    const [activeId, setActiveId] = useState();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const [isFocused, setIsfocused] = useState(true);

    useEffect(() => {
        loadData();
        BackHandler.addEventListener("hardwareBackPress", onBackPress);
        return () => {
            BackHandler.removeEventListener("hardwareBackPress", onBackPress);
        }
    }, []);

    const onBackPress = () => {
        setIsfocused(false);
        setTimeout(() => {
            props.navigation.goBack();
        }, 70);
        return true;
    }

    const loadData = () => {
        setLoading(true);
        getBranchesApi({ limit: 100 }).then(res => {
            setData(res.data);
            setError(false);
            // console.log("RESULT BRANCHES:::: ", res.data);
            setLoading(false);
        }).catch(error => {
            setError(true);
            setLoading(false);
            ShowMessage(error, 'fail');
        })
    }

    if (error) {
        return (
            <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
                <Header title={t('Our branches')} />
                <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20 }}>
                    <Empty retry={() => {
                        loadData();
                    }} />
                </View>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={t('Our branches')} overrideBack={() => {
                onBackPress();
            }} />
            <FlatList showsVerticalScrollIndicator={false} style={{ flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20 }}
                contentContainerStyle={{ flexGrow: 1, paddingTop: scale(14), paddingBottom: scale(10), ...defaultStyles.iosBottomMargin() }}
                data={data} keyExtractor={(item) => item.id}
                ListEmptyComponent={loading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noResultsFound')} />} renderItem={({ item }) => <Row item={item} itemIsFocused={isFocused} pressed={(id) => {
                    setActiveId(id);
                }} activeId={activeId} />}
                ItemSeparatorComponent={<View style={{ marginVertical: scale(5) }} />} />
        </View>
    );
}

export default Branches;