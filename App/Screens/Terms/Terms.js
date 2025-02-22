import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, Platform } from 'react-native';
import { useSelector } from 'react-redux';
import { Empty, Header, Image, LottieLoading, Text } from '../../Components';
import colors from '../../Utils/colors';
import { scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import sanitizeHtml from 'sanitize-html';
import RenderHtml from 'react-native-render-html';
import WebView from 'react-native-webview';

const Terms = (props) => {
    const { t, i18n } = useTranslation();
    const { rtl, company } = useSelector(state => ({
        company: state.auth.company,
        rtl: state.lang.rtl,
    }));
    const [cleanHtml, setCleanHtml] = useState();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getCleanHtml();
    }, []);

    const getCleanHtml = () => {
        try {
            setTimeout(async () => {
                let sanitized = await sanitizeHtml(company.terms ?? '');
                setCleanHtml(sanitized);
                setLoading(false);
            }, 100);
        }
        catch (error) {
            setLoading(false);
        }
    }

    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header title={t('terms and conditions')} navigation={props.navigation} />
            <ScrollView showsVerticalScrollIndicator={false} style={{
                flex: 1, backgroundColor: Platform.OS === 'ios' ? "white" : colors.whiteOpacityLight, borderTopRightRadius: 20, borderTopLeftRadius: 20,
            }} contentContainerStyle={{ flexGrow: 1, paddingHorizontal: scale(20), paddingVertical: scale(20) }}>
                {loading ? <LottieLoading loading={true} style={{ flex: 1, alignSelf: "stretch" }} /> : cleanHtml ? <RenderHtml source={{ html: cleanHtml }} /> : <Empty text={t('noDataFound')} />}
            </ScrollView>
        </View>
    );
}

export default Terms;