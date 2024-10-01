import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, View } from 'react-native';
import { Header } from '../../../Components';
import colors from '../../../Utils/colors';

const Favorite = (props) => {
    const { t, i18n } = useTranslation();
    return (
        <View style={{ 
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header titleBig={t('favLong')} noBack />
            {/* <FlatList data={[]} style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20 }} showsVerticalScrollIndicator={false} 
            ListEmptyComponent={<Empty text />} /> */}
        </View>
    );
}

export default Favorite;