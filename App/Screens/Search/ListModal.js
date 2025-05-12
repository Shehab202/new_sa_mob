import React, { Component, useEffect, useState } from 'react';
import { Text, Button, Image, Icon, RadioButton } from '../../Components';
import { connect, useSelector } from 'react-redux';
import { Platform, View, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, TouchableWithoutFeedback, KeyboardAvoidingView } from 'react-native';
import { useQuery, useQueryClient } from 'react-query';
import axios from 'axios';
import { API_ENDPOINT } from '../../configs';
import DatePicker from 'react-native-date-picker';
import colors from '../../Utils/colors';
import { lineScale, scale, scaledHeight } from '../../Utils/responsiveUtils';
import { useTranslation } from 'react-i18next';
import defaultStyles from '../../Utils/defaultStyles';
import FilterRowItem from './FilterRowItem';
import FilterInput from './FilterInput';

const ListModal = (props) => {
    const { i18n, t } = useTranslation();
    const { rtl, token } = useSelector((state) => ({
        rtl: state.lang.rtl,
        token: state.auth.token
    }));
    const { data, title, typeP, showAll, withSearch, changeProp, titleProp, isPrice, onApply } = props.route.params || {};
    const [type, setType] = useState(typeP);
    const [_data, setData] = useState(data);
    const [text, setText] = useState();

    const arabicRegex = /^[\u0621-\u064A0-9 ]*$/;

    let filterQuery = (text) => {
        // console.log("REGEX:::: ", arabicRegex.test(text));
        setData(data.filter(x => {
            if (typeof x.name === 'object') {
                if (arabicRegex.test(x.name.ar) && arabicRegex.test(text)) {
                    return x.name.ar.includes(text);
                }
                if (!arabicRegex.test(text)) {
                    return ((x.name.en).toLowerCase()).includes(text.toLowerCase());
                }
                else {
                    return false;
                }
            }
            else {
                if (arabicRegex.test(x.name) && arabicRegex.test(text)) {
                    return x.name.includes(text);
                }
                if (!arabicRegex.test(text)) {
                    return (x.name.toLowerCase()).includes(text.toLowerCase());
                }
                else {
                    return false;
                }
            }
        }));
    }

    return (
        <KeyboardAvoidingView style={{ flex: 1, alignSelf: "stretch" }} removeClippedSubviews={false} enabled={Platform.OS === 'ios'} behavior="padding">
            <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.7)" }}>
                <TouchableWithoutFeedback style={{ flex: 1 }} onPress={() => {
                    props.navigation.pop();
                }}>
                    <View style={{ flex: 1 }} />
                </TouchableWithoutFeedback>

                <View style={{ justifyContent: "flex-end" }}>

                    <View style={{ alignSelf: 'stretch', alignItems: "center", paddingVertical: scale(8) }} />

                    <TouchableOpacity style={{
                        alignSelf: 'center', alignItems: 'center', justifyContent: 'center', position: 'absolute',
                        top: 0, backgroundColor: "#EDEDED", elevation: 2, zIndex: 401, ...defaultStyles.circle(9),
                    }} activeOpacity={0.8} onPress={() => {
                        props.navigation.pop();
                    }}>
                        <Icon name="close" type="Ionicons" color={"#919BA9"} size={11} />
                    </TouchableOpacity>

                    <View style={{
                        backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20,
                        paddingTop: scale(25)
                    }}>
                        <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', paddingBottom: scale(14), paddingTop: scale(4) }}>
                            <Text bold size={8} style={{ textAlign: 'center', alignSelf: "center", lineHeight: lineScale(10) }}>{title}</Text>

                            {withSearch ? <View style={{ alignSelf: 'stretch', marginHorizontal: scale(10) }}>
                                <FilterInput onChange={(text) => {
                                    setText(text);
                                    filterQuery(text);
                                }} value={text} />
                            </View> : null}
                            <FlatList showsVerticalScrollIndicator={false} style={{ maxHeight: scaledHeight(25), alignSelf: "stretch" }}
                                contentContainerStyle={{ paddingHorizontal: scale(10), paddingTop: scale(6), paddingBottom: scale(10) }} keyExtractor={item => item.id}
                                ListHeaderComponent={<View style={{ alignSelf: 'stretch' }} removeClippedSubviews={false}>
                                    {showAll ? <FilterRowItem data={{ id: -1, name: t('all') }} index={-1} checked={type} onCheck={(val) => {
                                        setType(val);
                                    }} /> : null}
                                </View>}
                                renderItem={({ item, index }) => (
                                    <FilterRowItem data={item} index={index} checked={type} isPrice={isPrice} changeProp={changeProp} titleProp={titleProp} onCheck={(val) => {
                                        setType(val);
                                    }} />
                                )} data={_data}
                                ListEmptyComponent={<View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "center" }}><Text color={"#636270"} size={6}>{t('noResultsFound')}</Text></View>} />
                        </View>

                        <View style={{
                            alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                            shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6,
                            shadowColor: '#000000',
                            shadowRadius: 10,
                            shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                        }}>
                            <Button title={t('Confirm')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2}
                                style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }} onPress={() => {
                                    if (type) {
                                        props.route.params.onApply(type);
                                    }
                                    props.navigation.pop();
                                }} />
                        </View>
                    </View>
                </View>

            </View>
        </KeyboardAvoidingView>
    );
}

export default ListModal;