import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { Header } from '../../../Components';
import colors from '../../../Utils/colors';

const MyOrders = (props) => {
    const { t, i18n } = useTranslation(); 
    return (
        <View style={{ 
            flex: 1, backgroundColor: colors.statusBarPrimary
        }}>
            <Header titleBig={t('My ordersLong')} noBack navigation={props.navigation} />
        </View>
    );
}

export default MyOrders;