import React, { Component, useEffect, useState } from 'react';
import { Text, Button, Image, Icon, RadioButton, Input } from '../../Components';
import { connect, useSelector } from 'react-redux';
import { Platform, View, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, TouchableWithoutFeedback } from 'react-native';
import { API_ENDPOINT } from '../../configs';
import colors from '../../Utils/colors';
import { lineScale, scale, scaledHeight } from '../../Utils/responsiveUtils';
import { useTranslation } from 'react-i18next';
import defaultStyles from '../../Utils/defaultStyles';

const FilterInput = (props) => {
    const { onChange } = props;
    const { t } = useTranslation();
    const [text, setText] = useState(props.value);
    return (
        <Input name="text" defaultValue={props.value} containerStyle={{
            backgroundColor: "white", borderWidth: 1, borderColor: "#DFDFDF",
            borderRadius: 20, marginTop: scale(4), marginBottom: scale(2)
        }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: scale(8) }} startIcon={<Icon name="search" type="Feather" color="black" size={9} />}
            style={{ color: "black" }} cursorColor="black" size={6.5} onChangeText={(text) => {
                onChange(text);
                setText(text);
            }} placeholder={t('search1')} />
    );
}

export default FilterInput;