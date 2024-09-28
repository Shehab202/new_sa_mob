import React, { useState, useEffect } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Image, Text } from '../../../Components';

const More = (props) => {
    return (
        <View style={{ 
            flex: 1, backgroundColor: "white"
        }}>
            
            <TouchableOpacity style={{ paddingTop: 70 }} onPress={() => {
                props.navigation.navigate('Terms');
            }}>
                <Text>{"CLICK"}</Text>
            </TouchableOpacity>
        </View>
    );
}

export default More;