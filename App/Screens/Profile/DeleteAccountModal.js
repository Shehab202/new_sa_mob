import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, Keyboard, KeyboardAvoidingView, Platform, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import Images from "../../Assets/Images";
import { Text, Image, Icon, Button, Input } from '../../Components';
import { logoutFn } from "../../Redux/auth";
import colors from "../../Utils/colors";
import defaultStyles from "../../Utils/defaultStyles";
import { lineScale, scale, scaledHeight } from "../../Utils/responsiveUtils";
import { StackActions, useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from "react-redux";
import { deleteAccountApi, getDeleteReasonsApi } from "../../Utils/api";
import ShowMessage from "../../Utils/ShowMessage";

const DeleteAccountModal = (props) => {
    const { t, i18n } = useTranslation();
    const navigation = useNavigation();
    const { fromSettings } = props.route.params ?? {};
    const { rtl } = useSelector(state => ({
        rtl: state.lang.rtl,
    }))
    const [reasons, setReasons] = useState([]);
    const [loadingReasons, setLoadingReasons] = useState(false);
    const [reason, setReason] = useState();
    const [reasonNeeded, setReasonNeeded] = useState(false);
    const [notes, setNotes] = useState();
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();

    useEffect(() => {
        getReasons();
    }, []);

    const getReasons = () => {
        setLoadingReasons(true);
        getDeleteReasonsApi({ linit: 100 }).then(res => {
            setReasons(res.data);
            setLoadingReasons(false);
        }).catch(error => {
            setLoadingReasons(false);
            ShowMessage(error, 'fail');
        })
    }

    const deleteAccount = () => {
        if (!reason) {
            setReasonNeeded(true);
            return;
        }
        let _data = { deleteReason: reason.id };
        if (notes) {
            _data.deleteNotes = notes;
        }
        // console.log("DELETE DATA::: ", _data)
        setLoading(true);
        deleteAccountApi(_data).then(res => {
            setLoading(false);
            ShowMessage(t('doneDeleteAccount'), 'success');
            logoutFn();
            navigation.pop(fromSettings ? 1 : 2);
        }).catch(error => {
            setLoading(false);
            ShowMessage(error, 'fail');
        })
    }

    return (
        <KeyboardAvoidingView style={{ flex: 1, alignSelf: "stretch" }} behavior={Platform.OS === 'ios' ? "padding" : "height"}>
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
                    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                        <View style={{
                            backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20,
                            paddingTop: scale(30)
                        }}>
                            <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', paddingBottom: scale(14) }}>
                                <Text bold size={8} style={{ textAlign: 'center', alignSelf: "center", lineHeight: lineScale(10), paddingBottom: scale(6) }}>{t('deleteAccount')}</Text>
                                <Image source={Images.deleteGif} equalSize={25} resizeMode="contain" />
                                <Text size={7} color="#636270" style={{ textAlign: "center", paddingHorizontal: scale(20) }}>{t('deleteAccountMsg')}</Text>
                            </View>

                            <View style={{
                                backgroundColor: "white", overflow: "hidden", marginHorizontal: scale(20),
                                alignSelf: 'stretch', borderRadius: 15, borderWidth: 1, borderColor: "#D4D4D4"
                            }}>
                                <TouchableOpacity disabled={loadingReasons} style={{
                                    alignSelf: 'stretch', flexDirection: 'row', alignItems: "center",
                                    justifyContent: "space-between", paddingHorizontal: scale(10), paddingVertical: scale(6)
                                }} activeOpacity={0.8} onPress={() => {
                                    navigation.navigate("ListModal", {
                                        data: reasons, title: t('chooseReason'), typeP: reason, titleProp: true, onApply: (type) => {
                                            setReason(type);
                                            setReasonNeeded(false);
                                        }
                                    });
                                }}>
                                    <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: scale(4) }}>
                                        <Text size={7} style={{ lineHeight: lineScale(9) }}>{t('deleteReason')}</Text>
                                        <Text color="#636270" size={6} style={{ lineHeight: lineScale(8) }} numberOfLines={1}>{reason ? typeof reason.title === 'object' ? rtl ? reason.title.ar : reason.title.en : reason.title : t('chooseReason')}</Text>
                                    </View>
                                    <View>
                                        {loadingReasons ? <ActivityIndicator color={colors.textSecondary} /> : <Icon name="keyboard-arrow-down" type="MaterialIcons" color={colors.textSecondary} size={10} />}
                                    </View>
                                </TouchableOpacity>
                            </View>
                            {reasonNeeded ? <Text color={colors.highlight} size={5.5} style={{ paddingHorizontal: scale(24) }}>{`${t('deleteReason')} ${t('required')}`}</Text> : null}

                            <View style={{
                                alignSelf: 'stretch', borderRadius: 12, borderWidth: 1, borderColor: "#E2E2E2",
                                backgroundColor: "white", flexDirection: 'row', alignItems: 'center', justifyContent: "space-between",
                                paddingHorizontal: scale(10), marginTop: scale(10), marginHorizontal: scale(20)
                            }}>
                                <View style={{ flex: 1 }}>
                                    <Text color="#141513" size={6.5} style={{ lineHeight: lineScale(8.5), paddingTop: scale(8), paddingHorizontal: scale(4) }}>{t('notes')}</Text>
                                    <Input name="notes" containerStyle={{ alignSelf: 'stretch' }} inputStyle={{ paddingTop: 0, paddingBottom: 0, paddingHorizontal: 0 }}
                                        onChangeText={(text) => {
                                            setNotes(text);
                                        }} placeholder={t('writeYourNotes')} multiline cursorColor="black"
                                        style={{ color: "black", textAlignVertical: "top", height: scaledHeight(12), paddingTop: 0 }} />
                                </View>
                            </View>

                            <View style={{
                                alignSelf: 'stretch', elevation: 2, backgroundColor: "white", ...defaultStyles.iosBottomMargin(),
                                shadowOpacity: Platform.OS === 'ios' ? 0.3 : 0.6, marginTop: scale(12),
                                shadowColor: '#000000',
                                shadowRadius: 10,
                                shadowOffset: { width: 0, height: 4 }, borderWidth: Platform.OS === 'ios' ? 0 : 1, borderColor: "rgba(0, 0, 0, 0.11)",
                            }}>
                                <Button title={t('confirmDeleteAccount')} radius={20} size={8} color="white" backgroundColor={colors.buttonPrimary} elevation={2} loading={loading}
                                    style={{ alignSelf: 'stretch', paddingTop: scale(Platform.OS === 'ios' ? 8 : 6), paddingBottom: scale(8), borderWidth: 0, marginHorizontal: scale(20), marginVertical: scale(12) }} onPress={() => {
                                        deleteAccount();
                                    }} />
                            </View>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

export default DeleteAccountModal;