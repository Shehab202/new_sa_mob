import React from "react";
import { View, Text } from "../ui";
import I18n from "react-native-i18n";

export const ResultShow = props => {
    const { count } = props;
    return (
        <View stretch row {...props}>
            <Text color="primary" size={6}>{I18n.t('totalResults')}</Text>
            <Text color="primary" size={6}>{":"}</Text>
            <Text color="primary" size={6} mh={2}>{count}</Text>
        </View>
    );
}