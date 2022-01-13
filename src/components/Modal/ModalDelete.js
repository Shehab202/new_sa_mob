/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import {View, Text, Button, Icon, Image} from '../../ui';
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
        style={{alignSelf: 'center'}}
        center
        width={90}
        backgroundColor="white"
        touchableOpacity
        disabled
        onPress={() => {}}>
        <View stretch center mt={15}>
          {props.noImage ? null : (
            <Image
              source={require('../../assets/images/del.png')}
              height={8}
              width={16}
              resizeMode="contain"
            />
          )}
          <Text size={9} mv={7} stretch center>
            {props.title}
          </Text>
        </View>
        <Icon
          type={'AntDesign'}
          name={'close'}
          pt={Platform.OS === 'ios' ? 3 : undefined}
          color="gray"
          backgroundColor="#DCDCDC"
          circleRadius={8}
          size={7}
          m={7}
          style={{
            position: 'absolute',
            top: 0,
            left: rtl ? 0 : undefined,
            right: rtl ? undefined : 0,
          }}
          onPress={() => {
            props.changeState(false);
          }}
        />

        <Button
          stretch
          mh={10}
          mb={10}
          backgroundColor={'secondary'}
          title={I18n.t(props.noImage ? 'Cancel' : 'Delete')}
          color={'white'}
          touchableOpacity
          elevation={9}
          onPress={() => {
            props.onDone();
          }}
          processing={props.loading}
        />
      </View>
    </Modal>
  );
}
