import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, View } from 'react-native';
import Images from '../../../Assets/Images';
import { Empty, Header } from '../../../Components';
import colors from '../../../Utils/colors';

const Favorite = (props) => {
    const { t, i18n } = useTranslation();
    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header titleBig={t('favLong')} noBack notif />
            <FlatList data={[]} style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20 }} showsVerticalScrollIndicator={false}
                contentContainerStyle={{ flexGrow: 1 }}
                ListEmptyComponent={<Empty text={t('noCarsFound')} subText={t('browseAndChooseCar')} image={Images.emptyFav} />} />
        </View>
    );
}

export default Favorite;