import React, { Component } from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Button, Navigation, Image, Icon, ScrollView } from '../../ui';
import { connect } from 'react-redux';
import { Platform } from 'react-native';
import { useQuery } from 'react-query';
import axios from 'axios';
import { API_ENDPOINT } from '../../configs';

const ModalFilter = (props) => {

  const brand = useQuery('getBrand', gerBrandFn());
  const carType = useQuery('getType', getCarTypeFn());
  const carClass = useQuery('getClass', getClassFn());
  const strType = useQuery('getStrType', getStrTypeFn());
  const inColor = useQuery('getInColor', getInColorFn());
  const ExtColor = useQuery('getExtColor', getExtColorFn());
  const city = useQuery('getCities', getCitiesFn());

  let gerBrandFn = async () => {
    try {
      let response = await axios.get(`${API_ENDPOINT}/brand`);
      return response.data.data;
    }
    catch (error) {
      throw new Error(error);
    }
  }

  let getCarTypeFn = async () => {
    try {
      let response = await axios.get(`${API_ENDPOINT}/carType`);
      return response.data.data;
    }
    catch (error) {
      throw new Error(error);
    }
  }

  let getClassFn = async () => {
    try {
      let response = await axios.get(`${API_ENDPOINT}/class`);
      return response.data.data;
    }
    catch (error) {
      throw new Error(error);
    }
  }

  let getStrTypeFn = async () => {
    try {
      let response = await axios.get(`${API_ENDPOINT}/structureType`);
      return response.data.data;
    }
    catch (error) {
      throw new Error(error);
    }
  }

  let getInColorFn = async () => {
    try {
      let response = await axios.get(`${API_ENDPOINT}/color?type=INTERIOR`);
      return response.data.data;
    }
    catch (error) {
      throw new Error(error);
    }
  }

  let getExtColorFn = async () => {
    try {
      let response = await axios.get(`${API_ENDPOINT}/color?type=EXTERIOR`);
      return response.data.data;
    }
    catch (error) {
      throw new Error(error);
    }
  }

  let getCitiesFn = async () => {
    try {
      let response = await axios.get(`${API_ENDPOINT}/city`);
      return response.data.data;
    }
    catch (error) {
      throw new Error(error);
    }
  }

  return (
    <Modal
      isVisible={this.props.visible}
      transparent
      onRequestClose={() => {
        this.props.changeState(false);
      }}
      useNativeDriver
      onBackdropPress={() => this.props.changeState(false)}
      onBackButtonPress={() => this.props.changeState(false)}
      style={{
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <View
        stretch
        center
        style={{ alignSelf: 'center' }}
        width={100}
        backgroundColor="transparent">
        <View
          stretch
          backgroundColor="white"
          center
          width={100}>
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
              this.props.changeState(false);
            }}
          />

          <ScrollView stretch>

          </ScrollView>

          <Button
            title={I18n.t('search')}
            stretch
            mh={5}
            height={7}
            touchableOpacity
            mb={6} mt={5}
            bw={0}
            onPress={() => {
              Navigation.push('Login');
              this.props.changeState(false);
            }}
          />
        </View>
      </View>
    </Modal>
  );
}

const mapStateToProps = state => {
  return {
    rtl: state.lang.rtl,
  };
};

export default connect(
  mapStateToProps,
  {},
)(ModalFilter);
