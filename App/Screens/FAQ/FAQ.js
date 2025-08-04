import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import { getAppFAQApi, getAppFAQCatsApi } from '../../Utils/api';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import CategoryRow from './CategoryRow';
import Row from './Row';

const FAQ = (props) => {
    const { t, i18n } = useTranslation();
    const { rtl, company } = useSelector((state) => ({
        rtl: state.lang.rtl,
        company: state.auth.company,
    }));
    const [activeId, setActiveId] = useState();
    const [loading, setLoading] = useState(false);
    const [loadingCats, setLoadingCats] = useState(false);
    const [faqCatsData, setFaqCatsData] = useState([]);
    const [data, setData] = useState([]);
    const [faqCatId, setFaqCatId] = useState(-1);

    const listRef = useRef();

    useEffect(() => {
        loadFaqCats();
    }, []);

    useEffect(() => {
        loadData();
    }, [faqCatId]);

    const loadFaqCats = () => {
        setLoadingCats(true);
        getAppFAQCatsApi({ active: true, limit: 100 }).then(res => {
            setFaqCatsData([{ id: -1, name: t('all'), active: true }, ...res.data]);
            setLoadingCats(false);
        }).catch(error => {
            setLoadingCats(false);
        });
    }

    const loadData = () => {
        setLoading(true);
        setData([]);
        getAppFAQApi(faqCatId !== -1 ? { category: faqCatId, active: true, limit: 100 } : { active: true, limit: 100 }).then(res => {
            setData(res.data);
            setLoading(false);
        }).catch(error => {
            setLoading(false);
        });
    }

    if ((loadingCats || loading) && faqCatsData.length === 0) {
        return (
            <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
                <Header title={t('commonQuestions')} />
                <View style={{
                    flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20,
                    paddingTop: scale(14), paddingBottom: scale(10), alignItems: 'center', justifyContent: 'center', ...defaultStyles.iosBottomMargin()
                }}>
                    <LottieLoading style={{ flex: 1 }} loading={true} />
                </View>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={t('commonQuestions')} />
            {faqCatsData.length === 0 ? null : <View style={[{ alignSelf: 'stretch', marginBottom: scale(10) }, Platform.OS === 'ios' ? {} : { alignItems: "flex-start" }]}>
                <FlatList data={faqCatsData} showsHorizontalScrollIndicator={false} horizontal={true} keyExtractor={(item) => item.id} ref={listRef}
                    contentContainerStyle={{ paddingEnd: scale(20), paddingStart: scale(20) }} renderItem={({ item }) => <CategoryRow item={item} activeId={faqCatId} setActive={(id) => {
                        setFaqCatId(id);
                        if (listRef.current) {
                            let index = faqCatsData.findIndex(x => x.id === id);
                            console.log("INDEX::: ", index);
                            listRef.current.scrollToIndex({
                                index: index === -1 ? 0 : index,
                                animated: true,
                                viewOffset: 0,
                                viewPosition: 0.5
                            });
                        }
                    }} />}
                    ItemSeparatorComponent={<View style={{ marginHorizontal: scale(4) }} />} />
            </View>}
            <FlatList showsVerticalScrollIndicator={false} style={{ flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20 }}
                contentContainerStyle={{ flexGrow: 1, paddingTop: scale(14), paddingBottom: scale(10), ...defaultStyles.iosBottomMargin() }}
                data={data} keyExtractor={(item) => item.id}
                ListEmptyComponent={loading ? <LottieLoading style={{ flex: 1 }} loading={true} /> : <Empty text={t('noResultsFound')} />} renderItem={({ item }) => <Row item={item} activeId={activeId} pressed={(id) => setActiveId(id)} />}
                ItemSeparatorComponent={<View style={{ marginVertical: scale(5) }} />} />
        </View>
    );
}

export default FAQ;