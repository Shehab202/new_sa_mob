import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import { Header, Image, Text } from '../../Components';
import colors from '../../Utils/colors';
import { scale } from '../../Utils/responsiveUtils';
import sanitizeHtml from 'sanitize-html';
import RenderHtml from 'react-native-render-html';

const Terms = (props) => {
    const { t, i18n } = useTranslation();
    const { rtl, company } = useSelector(state => ({
        company: state.auth.company,
        rtl: state.lang.rtl,
    }));
    const [cleanHtml, setCleanHtml] = useState();

    useEffect(() => {
        getCleanHtml();
    }, []);

    const getCleanHtml = () => {
        setCleanHtml(sanitizeHtml(company.terms ?? ''));
    }

    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header title={t('terms and conditions')} navigation={props.navigation} />
            <ScrollView showsVerticalScrollIndicator={false} style={{
                flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20,
            }} contentContainerStyle={{ paddingHorizontal: scale(20), paddingVertical: scale(20) }}>
                {cleanHtml ? <RenderHtml source={{ html: cleanHtml }} /> : null}
            </ScrollView>
        </View>
    );
}

export default Terms;