import React, { Component, useState } from 'react';
import { Icon, List, Text, View } from '../../ui';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';

const Row = (props) => {
    const item = props.data.item;

    return (
        <View stretch p={2} center mh={1} touchableOpacity>
            <View stretch circleRadius={10} touchableOpacity
                center bw={props.selected._id === item._id ? 3 : 0}
                bc={'#' + item.color.value}>
                <View circleRadius={7} backgroundColor={'#' + item.color.value}
                    onPress={props.notInStock ? undefined : () => {
                        if (props.selected._id !== item._id) {
                            props.onSeleted(item, item._id)
                        }
                    }}
                />
            </View>
        </View>
    );
};

export default Row;
