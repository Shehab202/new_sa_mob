import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, Platform, KeyboardAvoidingView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Header, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import ChangePassword from './ChangePassword';
import PersonalProfile from './PersonalProfile';

const Profile = props => {
    const { t } = useTranslation();
    const { user } = useSelector((state) => ({
        user: state.auth.user,
    }))
    const [choice, setChoice] = useState("PROFILE");

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} enabled={Platform.OS === 'ios'} behavior="padding">
            <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
                <Header title={t('personalProfile')} />

                {user.provider_id ? null : <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: "space-between", flexDirection: 'row', paddingHorizontal: scale(20) }}>
                    <TouchableOpacity activeOpacity={0.8} onPress={() => {
                        setChoice("PROFILE");
                    }} style={{
                        flex: 1, alignItems: "center", justifyContent: 'center', borderRadius: 20, backgroundColor: choice === 'PROFILE' ? colors.buttonPrimary : colors.whiteOpacity,
                        paddingBottom: scale(5), paddingTop: scale(Platform.OS === 'ios' ? 5 : 2),
                    }}>
                        <Text color={choice === 'PROFILE' ? "white" : "#C0C0C0"} size={6.5}>{t('personalData')}</Text>
                    </TouchableOpacity>
                    <View style={{ marginHorizontal: scale(3) }} />
                    <TouchableOpacity activeOpacity={0.8} onPress={() => {
                        setChoice("PASSWORD");
                    }} style={{
                        flex: 1, alignItems: "center", justifyContent: 'center', borderRadius: 20, backgroundColor: choice !== 'PROFILE' ? colors.buttonPrimary : colors.whiteOpacity,
                        paddingBottom: scale(5), paddingTop: scale(Platform.OS === 'ios' ? 5 : 2),
                    }}>
                        <Text color={choice === 'PROFILE' ? "#C0C0C0" : "white"} size={6.5}>{t('changePassword')}</Text>
                    </TouchableOpacity>
                </View>}


                <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, marginTop: scale(16) }}>
                    {user.provider_id ? <PersonalProfile /> : choice === 'PROFILE' ? <PersonalProfile /> : <ChangePassword />}
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

export default Profile;