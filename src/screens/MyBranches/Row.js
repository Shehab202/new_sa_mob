import React, { Component } from 'react';
import { Icon, List, Text, View } from '../../ui';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import Communications from 'react-native-communications';
import { Linking } from 'react-native';

const Row = (props) => {
    const data = props.data;
    return (
        <View flex stretch backgroundColor={colors.white} pv={3} ph={2} mh={4} mt={3} onPress={() => {
            props.onSelected(data)
        }}>
            <View flex stretch ph={1}>
                <Text size={8.5} bold color="primaryText">{data.name}</Text>
            </View>
            {data.phone1 ? <View stretch row mv={1} onPress={() => {
                Communications.phonecall(data.phone1, true);
            }}>
                <Icon
                    name="phone-iphone"
                    type="MaterialIcons"
                    color={colors.secondary}
                    mr={1}
                    size={9}
                />
                <Text size={6.5}>{data.phone1}</Text>
            </View> : null}
            {data.phone2 ? <View stretch row mv={1} onPress={() => {
                Communications.phonecall(data.phone2, true);
            }}>
                <Icon
                    name="phone-iphone"
                    type="MaterialIcons"
                    color={colors.secondary}
                    mr={1}
                    size={9}
                />
                <Text size={6.5}>{data.phone2}</Text>
            </View> : null}
            {data.landlinePhone ? <View stretch row mv={1} onPress={() => {
                Communications.phonecall(data.landlinePhone, true);
            }}>
                <Icon
                    name="phone-classic"
                    type="MaterialCommunityIcons"
                    color={colors.secondary}
                    mr={2}
                    size={9}
                />
                <Text size={6.5}>{data.landlinePhone}</Text>
            </View> : null}
            <View flex stretch row
                onPress={() => { props.goMap(data) }}>
                <View stretch style={{ justifyContent: 'flex-start' }}>
                    <Icon
                        name="location-on"
                        type="MaterialIcons"
                        color={colors.secondary}
                        mr={2}
                        pt={1}
                        size={10}
                    />
                </View>
                <View flex stretch>
                    <Text size={6.5} mt={-1}>{data.address}</Text>
                    {data.link ? <Text color="secondary" size={6.5} line numberOfLines={1}>{data.link}</Text> : null}
                </View>
            </View>
        </View>
    );
};

export default Row;
