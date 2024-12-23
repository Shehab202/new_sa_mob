import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import { Header, Image, Text } from '../../Components';
import colors from '../../Utils/colors';
import { scale } from '../../Utils/responsiveUtils';
import sanitizeHtml from 'sanitize-html';
import RenderHtml from 'react-native-render-html';

const Privacy = (props) => {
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
        setCleanHtml(sanitizeHtml(company.privacy ?? ''));
    }

    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header title={t('Privacy policy')} navigation={props.navigation} />
            <ScrollView showsVerticalScrollIndicator={false} style={{
                flex: 1, backgroundColor: "white", borderTopRightRadius: 20, borderTopLeftRadius: 20,
            }} contentContainerStyle={{ paddingHorizontal: scale(20), paddingVertical: scale(20) }}>
                {cleanHtml ? <RenderHtml source={{ html: cleanHtml }} /> : null}
                {/* {company.privacy && company.privacy.length > 0 ? company.privacy.map((item, index) => (
                    <View style={{ alignSelf: 'stretch', marginBottom: scale(6) }}>
                        <Text color={colors.textPrimary} bold size={7.5}>{typeof item.title === 'object' ? rtl ? item.title.ar : item.title.en : item.title}</Text>
                        <Text color="#636270" size={6} style={{ marginTop: scale(4) }}>{typeof item.description === 'object' ? rtl ? item.description.ar : item.description.en : item.description}</Text>
                    </View>
                )) : <Text color={'#636270'} size={6.5}>
                    {company.privacy
                        ? company.privacy.ar
                            ? rtl
                                ? company.privacy.ar
                                : company.privacy.en
                            : company.privacy
                        : ''}
                </Text>} */}
            </ScrollView>
        </View>
    );
}

export default Privacy;