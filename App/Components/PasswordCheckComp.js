import React, { useEffect, useState } from 'react';
import { Text, Image, Icon, Button } from '../Components';
import ShowMessage from '../Utils/ShowMessage';
import { ActivityIndicator, Platform, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { lineScale, scale, scaledHeight, scaledWidth } from '../Utils/responsiveUtils';
import colors from '../Utils/colors';
import Images from '../Assets/Images';
import defaultStyles from '../Utils/defaultStyles';

const PasswordCheckComp = (props) => {
    const { password, dark, hide } = props;
    const { t } = useTranslation();

    useEffect(() => {
        checkPasswordStrength();
    }, [password]);

    const checkPasswordStrength = () => {
        if (!password) return;
        let score = 0;
        if (password.length >= 8) score = 3;
        score += Math.min((password.match(/[a-z]/g) || []).length, 3);
        score += Math.min((password.match(/[A-Z]/g) || []).length, 3);
        score += Math.min((password.match(/[0-9]/g) || []).length, 4);
        score += Math.min((password.match(/[^a-zA-Z0-9]/g) || []).length * 2, 6);

        score = Math.min(score, 18);

        if (score <= 6) return { color: "#ff4d4d", grade: t('weak'), score: score };
        if (score <= 9) return { color: "#ffa500", grade: t('medium'), score: score };
        else return { color: "#4caf50", grade: t('strong'), score: score };
    }

    if (!password || hide) {
        return;
    }

    const showPasswordStrength = () => {
        let strength = checkPasswordStrength();
        return (
            <View style={{ alignSelf: "stretch", flexDirection: 'row', alignItems: 'center' }}>
                <Text color={dark ? "white" : colors.textPrimary} size={6.5}>{t('passwordStrength')}</Text>
                <View style={{
                    flex: 1, marginHorizontal: scale(8), borderRadius: 5, backgroundColor: "#F1F1F1",
                    height: scaledHeight(0.8), flexDirection: 'row', overflow: "hidden"
                }}>
                    <View style={{ flex: strength.score / 18, backgroundColor: strength.color, borderRadius: 5 }} />
                </View>
                <Text color={dark ? "white" : colors.textPrimary} size={6.5}>{strength.grade}</Text>
            </View>
        );
    }

    const renderCondition = (regex, text) => {
        return (
            <View style={{ alignSelf: 'stretch', alignItems: 'center', flexDirection: 'row', marginTop: scale(3) }}>
                {password.match(regex) ? <Icon name="checkcircle" type="AntDesign" color={colors.textSecondary} /> : <Icon name="infocirlce" type="AntDesign" color={"#A1A1A1"} />}
                <Text color={dark ? "white" : colors.textPrimary} size={6.5} style={{ marginHorizontal: scale(6) }}>{text}</Text>
            </View>
        );
    }

    return (
        <View style={[{
            alignSelf: 'stretch', 
            // borderWidth: 1, borderColor: colors.textSecondary, borderRadius: 10, paddingHorizontal: scale(8), 
            paddingVertical: scale(6), marginTop: scale(6)
        }, props.style]}>
            {showPasswordStrength()}
            {renderCondition(/^.{8,}/g, t('charLimit'))}
            {renderCondition(/[a-z]/g, t('smallChar'))}
            {renderCondition(/[A-Z]/g, t('capitalChar'))}
            {renderCondition(/[0-9]/g, t('numberChar'))}
            {renderCondition(/[^a-zA-Z0-9]/g, t('specialChar'))}
        </View>
    );
}

export default PasswordCheckComp;