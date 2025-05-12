import React, { Component, useEffect, useState } from 'react';
import { Text, Button, Image, Icon, RadioButton } from '../../Components';
import { connect, useSelector } from 'react-redux';
import { Platform, View, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, TouchableWithoutFeedback } from 'react-native';
import { API_ENDPOINT } from '../../configs';
import colors from '../../Utils/colors';
import { lineScale, scale, scaledHeight } from '../../Utils/responsiveUtils';
import { useTranslation } from 'react-i18next';
import defaultStyles from '../../Utils/defaultStyles';
import { parseNum } from '../../Utils/HelperFunctions';

const FilterRowItem = (props) => {
    const { t } = useTranslation();
    const { company } = useSelector((state) => ({
        company: state.auth.company,
    }));
    const { data, checked, onCheck, changeProp, titleProp, isPrice } = props;
    const rtl = useSelector(state => state.lang.rtl);
    const [active, setActive] = useState(!checked ? false : isPrice ? checked === data : checked.id === data.id);

    useEffect(() => {
        setActive(!checked ? false : isPrice ? checked === data : checked.id === data.id);
    }, [checked, data]);

    let getPropName = () => {
        if (changeProp) {
            return "year";
        }
        if (titleProp) {
            return "title";
        }
        return "name";
    }

    return (
        <TouchableOpacity style={{ flexDirection: 'row', alignSelf: 'stretch', alignItems: 'center', marginVertical: scale(3) }} activeOpacity={0.8} onPress={() => {
            setActive(true);
            onCheck(checked && (isPrice ? checked === data : checked.id === data.id) ? data : data);
        }}>
            <RadioButton toggle active={active} borderRadius={7} borderColor={active ? colors.textSecondary : "black"} size={5.5} innerSize={3.8} innerColor={active ? colors.textSecondary : "white"} onPress={(val) => {
                setActive(true);
                onCheck(checked && (isPrice ? checked === data : checked.id === data.id) ? data : data);
            }} />
            <Text color={active ? colors.textSecondary : "#636270"} size={6.5} style={{ paddingHorizontal: scale(8), lineHeight: lineScale(10) }}>{isPrice && data !== 999999999 ? <Text color={active ? colors.textSecondary : "#636270"} size={8.2} currency>{"SAR"} </Text> : null}{isPrice ? data === 999999999 ? `${t('moreThan')} ${parseNum.format(company.priceFilters[company.priceFilters.length - 1])}` : parseNum.format(data) : typeof data[getPropName()] === 'object' ? rtl ? data[getPropName()].ar : data[getPropName()].en : data[getPropName()]}</Text>
        </TouchableOpacity>
    );
}

export default FilterRowItem;