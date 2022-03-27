/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Button, Icon, Image } from '../../ui';
import { useSelector } from 'react-redux';
import { Platform } from 'react-native';

export default function ModalDelete(props) {
  const rtl = useSelector(state => state.lang.rtl);

  return (
    <Modal
      isVisible={props.visible}
      transparent
      onRequestClose={() => {
        props.changeState(false);
      }}
      useNativeDriver
      onBackdropPress={() => props.changeState(false)}
      onBackButtonPress={() => props.changeState(false)}
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 0,
      }}>
      <View
        stretch
        style={{ alignSelf: 'center' }}
        center
        width={85}
        backgroundColor="white"
        touchableOpacity
        disabled
        onPress={() => { }}>
        <View stretch center mt={6}>
          {props.noImage ? null : (
            <Image
              source={require('../../assets/images/warning.png')}
              equalSize={20}
              resizeMode="stretch"
            />
          )}
          <Text size={7} mv={4} bold>
            {props.title}
          </Text>
        </View>
        <Icon
          type={'MaterialCommunityIcons'}
          name={'close-thick'}
          size={6.5}
          circleRadius={6}
          color="secondaryText"
          pt={Platform.OS === 'ios' ? 3 : undefined}
          backgroundColor="rgba(114,124,142,0.2)"
          m={4}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
          }}
          onPress={() => {
            props.changeState(false);
          }}
        />

        <Button
          stretch
          mh={5}
          mb={6}
          size={7}
          backgroundColor={'primary'}
          title={props.buttonText ? props.buttonText : I18n.t(props.noImage ? 'Cancel' : 'Delete')}
          color={'white'}
          touchableOpacity
          elevation={4}
          onPress={() => {
            props.onDone();
          }}
          processing={props.loading}
        />
      </View>
    </Modal>
  );
}
