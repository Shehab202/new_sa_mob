import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { Header } from '../../../Components';
import { TabButton } from '../../../Navigation/TabButton';
import colors from '../../../Utils/colors';

const Home = (props) => {
    const { t, i18n } = useTranslation();
    return (
        <View style={{
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header imgBig noBack navigation={props.navigation} fixed />
        </View>
    );
}

export default Home;