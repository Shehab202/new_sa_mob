import React, { Component, useState } from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Button, Navigation, Image, Icon, Input, Form, showError, showSuccess } from '../../ui';
import { connect, useSelector } from 'react-redux';
import colors from '../../ui/defaults/colors';
import { validationSchema } from './validationLogin';
import { API_ENDPOINT } from '../../configs';
import Axios from 'axios';
import AsyncStorage from '@react-native-community/async-storage';
import { Platform } from 'react-native';

const SubscribeModal = (props) => {

  const rtl = useSelector(state => state.lang.rtl);
  const [loading, setLoading] = useState(false);

  const onSubmit = values => {
    if (values.phone === '')
      delete values.phone
    if (values.email === '')
      delete values.email
    setLoading(true)
    Axios
      .post(`${API_ENDPOINT}/subscription`, values)
      .then(async (res) => {
        await AsyncStorage.setItem('Subscription', 'Subscription');
        setLoading(false);
        showSuccess(I18n.t('Your subscription was successful'));
        props.changeState(false);
      })
      .catch(error => {
        setLoading(false)
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else {
          showError(error.response.data.errors[0].msg);
        }
      });
  };


  const renderForm = ({ injectFormProps, handleSubmit }) => (
    <View stretch ph={1} mt={10} mh={2}>
      <View stretch>
        <Input
          {...injectFormProps('email')}
          placeholder={I18n.t('email')}
          backgroundColor={colors.bg}
          email stretch height={7}
          rightItems={
            <Icon
              name="email-outline"
              type={'MaterialCommunityIcons'}
              size={10}
              pr={5}
              color={colors.grey}
            />
          }
        />
        <Input
          {...injectFormProps('phone')}
          placeholder={I18n.t('mobile')}
          backgroundColor={colors.bg}
          phone stretch height={7}
          rightItems={
            <Icon
              name="mobile-alt"
              type={'FontAwesome5'}
              size={10}
              pr={5}
              color={colors.grey}
            />
          }
        />
      </View>
      <Button
        title={I18n.t('subscribe')}
        backgroundColor="secondary"
        width={75}
        touchableOpacity
        pv={2}
        mv={5}
        mb={10}
        bw={0}
        onPress={loading ? null : handleSubmit}
        processing={loading}
      />

    </View>
  );

  return (
    <Modal
      isVisible={props.visible}
      transparent
      onRequestClose={() => {
        props.changeState(false);
      }}
      useNativeDriver
      avoidKeyboard
      onBackdropPress={() => props.changeState(false)}
      onBackButtonPress={() => props.changeState(false)}
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        margin: 0,
      }}>
      <View
        stretch
        center
        style={{ alignSelf: 'center' }}
        width={90}
        backgroundColor="transparent">
        <View
          stretch
          backgroundColor="white"
          center
          mt={2}
          ph={10}
          borderRadius={10}
          width={90}>
          <Text size={8} mt={20} center color="#2D2D2D" bold>
            {I18n.t('Subscribe')}
          </Text>
          <Icon
            type={'AntDesign'}
            name={'close'}
            pt={Platform.OS === 'ios' ? 3 : undefined}
            size={7}
            circleRadius={8}
            backgroundColor="#DCDCDC"
            m={7}
            style={{
              position: 'absolute',
              top: 0,
              left: rtl ? 0 : undefined,
              right: !rtl ? 0 : undefined,
            }}
            onPress={() => {
              props.changeState(false);
            }}
          />
          <Icon
            type={'MaterialIcons'}
            name={'local-offer'}
            size={25} color={colors.primary}
            m={7}
          />
          <Text pt={5} color={colors.text} bold>
            {I18n.t('emailOrPhone')}
          </Text>
          <Form
            schema={{
              phone: '',
              email: '',
            }}
            onSubmit={onSubmit}
            render={renderForm}
          // validationSchema={validationSchema}
          />

        </View>
      </View>
    </Modal>
  );
}

export default SubscribeModal;
