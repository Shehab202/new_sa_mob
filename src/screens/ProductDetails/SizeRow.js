import React, { Component, useState } from 'react';
import { Icon, List, Text, View } from '../../ui';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';

const Row = (props) => {
    const item = props.data.item;
    return (
        <View stretch p={2} center mh={1}>
            <View borderRadius={20} center backgroundColor={colors.white} ph={4}
                bw={props.selected._id === item._id ? 2.5 : 0} bc={colors.primary}
                onPress={props.notInStock ? undefined : () => {
                    if (props.selected._id !== item.size._id) {
                        props.onSeleted(item, item.size._id)
                    }
                }}
            >
                <Text size={(item.size.name).includes('.') ? 6 : 7} bold mb={2}
                    style={{ textDecorationLine: item.quantity === 0 ? 'underline line-through' : 'none' }}
                    color={props.notInStock ? colors.graytextC : colors.secondary} >{item.size.name}</Text>
            </View>
        </View>
    );
};

export default Row;
