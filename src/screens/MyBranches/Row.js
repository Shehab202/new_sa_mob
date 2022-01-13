import React, { Component } from 'react';
import { Icon, List, Text, View } from '../../ui';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import Communications from 'react-native-communications';

const Row = (props) => {
    const data = props.data;
    return (
        <View flex stretch backgroundColor={colors.white} p={5} mh={5} mv={3}>
            <View flex stretch row mb={3}>
                <View flex stretch>
                    <Text size={10}>{data.name}</Text>
                </View>
                <View onPress={() => { props.goMap(data) }}>
                    <Icon
                        name="location-on"
                        type="MaterialIcons"
                        color={colors.white}
                        ml={3} backgroundColor={colors.secondary}
                        size={12} pv={0.5}
                    />
                </View>
            </View>
            <View stretch row mv={2} onPress={() => {
                Communications.phonecall(data.phone, true);
            }}>
                <Icon
                    name="phone-iphone"
                    type="MaterialIcons"
                    color={colors.primary}
                    mr={3}
                    size={12}
                />
                <Text size={7}>{data.phone}</Text>
            </View>
            <View flex stretch row
                onPress={() => { props.onSelected(data) }}>
                <Icon
                    name="location-on"
                    type="MaterialIcons"
                    color={colors.primary}
                    mr={2}
                    size={12}
                />
                <View flex stretch>
                    <Text size={7}>{data.address}</Text>
                </View>
            </View>
        </View>
    );
};

export default Row;
