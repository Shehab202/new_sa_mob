import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import Row from './Row';

const FAQ = (props) => {
    const { t, i18n } = useTranslation();
    const { rtl, company } = useSelector((state) => ({
        rtl: state.lang.rtl,
        company: state.auth.company,
    }));
    const [activeId, setActiveId] = useState();

    useEffect(() => {
        // console.log("COMPANY:::::: ", company);
    }, []);

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={t('commonQuestions')} />
            <FlatList showsVerticalScrollIndicator={false} style={{ flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20 }}
                contentContainerStyle={{ flexGrow: 1, paddingTop: scale(14), paddingBottom: scale(10), ...defaultStyles.iosBottomMargin() }}
                data={company.commonQuestions && Array.isArray(company.commonQuestions) ? company.commonQuestions : []} keyExtractor={(item) => item._id}
                ListEmptyComponent={<Empty text={t('noResultsFound')} />} renderItem={({ item }) => <Row item={item} activeId={activeId} pressed={(id) => setActiveId(id)} />}
                ItemSeparatorComponent={<View style={{ marginVertical: scale(5) }} />} />
        </View>
    );
}

export default FAQ;